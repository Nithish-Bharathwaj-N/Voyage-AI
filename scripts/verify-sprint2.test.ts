import { test, describe } from 'node:test';
import assert from 'node:assert';

describe('Sprint 2: Unified Itinerary Engine & Workflow Verification', () => {
  const API_BASE = 'http://localhost:3001/api/v1';

  test('1. Trip Creation with DayPlan & Activity Generation', async () => {
    const payload = {
      title: 'Dolomites Alpine Explorer',
      destinationId: 'dolomites-italy',
      startDate: new Date('2026-07-10').toISOString(),
      endDate: new Date('2026-07-14').toISOString(),
      budget: 'LUXURY',
      travelStyle: 'ADVENTURE',
      companions: 2,
      notes: 'Scenic hikes, mountain huts, panoramic photography'
    };

    const res = await fetch(`${API_BASE}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    assert.strictEqual(res.status, 201, 'Should return 201 Created');
    const trip = await res.json();
    assert.ok(trip.id, 'Trip should have an ID');
    assert.strictEqual(trip.title, payload.title);
    assert.ok(Array.isArray(trip.dayPlans), 'Trip must have dayPlans array');
    assert.ok(trip.dayPlans.length >= 4, `Expected at least 4 day plans for 4-day trip, got ${trip.dayPlans.length}`);
    
    // Check activities in day 1
    const day1 = trip.dayPlans[0];
    assert.ok(day1.activities.length > 0, 'Day 1 must have generated activities');
    assert.ok(day1.activities[0].title, 'Activity must have a title');
    assert.ok(day1.activities[0].type, 'Activity must have a type');

    // Storage metadata check
    assert.ok(trip._storage, 'Trip must expose _storage metadata');
    assert.ok(typeof trip._storage.durable === 'boolean', '_storage.durable must be boolean');
    assert.ok(['postgresql', 'in-memory'].includes(trip._storage.mode), '_storage.mode must be valid');
  });

  test('2. AI Plan Schema Validation & Resilient Fallback via Live WebSocket', async () => {
    const { io } = await import('../apps/web/node_modules/socket.io-client/build/cjs/index.js');
    
    const socket = io('http://localhost:3001/ai', {
      transports: ['websocket'],
      timeout: 8000,
    });

    const plan = await new Promise<any>((resolve, reject) => {
      const timer = setTimeout(() => {
        socket.disconnect();
        reject(new Error('AI generation timed out after 8s'));
      }, 8000);

      socket.on('connect', () => {
        socket.emit('generate_plan', {
          sessionId: `test_sess_${Date.now()}`,
          inputData: {
            destinations: ['Kyoto, Japan'],
            travelDates: { start: '2026-10-01', end: '2026-10-04' },
            budget: 'MODERATE',
            travelStyle: 'CULTURAL',
          },
        });
      });

      socket.on('plan_completed', (data: any) => {
        clearTimeout(timer);
        socket.disconnect();
        resolve(data.plan);
      });

      socket.on('workflow_error', (err: any) => {
        clearTimeout(timer);
        socket.disconnect();
        reject(new Error(`Workflow error from AI Gateway: ${JSON.stringify(err)}`));
      });

      socket.on('connect_error', (err: any) => {
        clearTimeout(timer);
        socket.disconnect();
        reject(err);
      });
    });

    assert.ok(plan, 'AI Plan must not be null');
    assert.ok(plan.tripName, 'AI Plan must have tripName');
    assert.ok(Array.isArray(plan.days), 'AI Plan must contain days array');
    assert.ok(plan.days.length >= 3, `Expected at least 3 days, got ${plan.days.length}`);
    assert.ok(plan.days[0].morning && plan.days[0].morning.length > 0, 'Day 1 must have morning activities');
    assert.ok(plan.days[0].afternoon && plan.days[0].afternoon.length > 0, 'Day 1 must have afternoon activities');
    assert.ok(plan.days[0].evening && plan.days[0].evening.length > 0, 'Day 1 must have evening activities');
    assert.ok(plan.estimatedCost > 0, 'AI Plan must have positive estimatedCost');
    assert.ok(plan.confidence >= 0.8, 'AI Plan confidence must be high');
  });

  test('3. Itinerary Activity Creation & Real-time Update', async () => {
    // 1. Create a base trip
    const createRes = await fetch(`${API_BASE}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Swiss Lake Tour',
        destinationId: 'lake-geneva',
        startDate: new Date('2026-09-01').toISOString(),
        endDate: new Date('2026-09-03').toISOString(),
        budget: 'MODERATE',
      }),
    });
    const trip = await createRes.json();
    const dayPlanId = trip.dayPlans[0].id;

    // 2. Add an activity to Day 1
    const newActivityPayload = {
      title: 'Steamboat Cruise & Vineyards',
      type: 'activity',
      startTime: '14:30',
      endTime: '17:00',
      location: 'Lavaux Terraces',
      costMin: 45,
      costMax: 70,
      currency: 'USD',
      notes: 'UNESCO World Heritage vineyard route',
    };

    const addRes = await fetch(`${API_BASE}/trips/${trip.id}/activities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayPlanId,
        activity: newActivityPayload,
      }),
    });

    assert.strictEqual(addRes.status, 201, 'Activity addition should return 201');
    const addedAct = await addRes.json();
    assert.strictEqual(addedAct.title, newActivityPayload.title);
    assert.strictEqual(addedAct.costMin, 45);

    // 3. Fetch trip and verify activity is persisted in Day 1
    const getRes = await fetch(`${API_BASE}/trips/${trip.id}`);
    const updatedTrip = await getRes.json();
    const day1Acts = updatedTrip.dayPlans[0].activities;
    const found = day1Acts.find((a: any) => a.title === newActivityPayload.title);
    assert.ok(found, 'Added activity must be found in refreshed trip dayPlan');
  });

  test('4. Activity Reordering Sequence Verification', async () => {
    const createRes = await fetch(`${API_BASE}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Kyoto Heritage Journey',
        destinationId: 'kyoto',
        startDate: new Date('2026-11-10').toISOString(),
        endDate: new Date('2026-11-12').toISOString(),
      }),
    });
    const trip = await createRes.json();
    const day1 = trip.dayPlans[0];
    const originalIds = day1.activities.map((a: any) => a.id);
    assert.ok(originalIds.length >= 2, 'Day must have at least 2 activities to test reordering');

    // Invert the order
    const reversedIds = [...originalIds].reverse();

    const reorderRes = await fetch(`${API_BASE}/trips/${trip.id}/activities/reorder`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayPlanId: day1.id,
        activityIds: reversedIds,
      }),
    });

    assert.strictEqual(reorderRes.status, 200, 'Reorder endpoint should return 200');

    // Fetch refreshed trip
    const getRes = await fetch(`${API_BASE}/trips/${trip.id}`);
    const refreshedTrip = await getRes.json();
    const refreshedIds = refreshedTrip.dayPlans[0].activities.map((a: any) => a.id);
    assert.deepStrictEqual(refreshedIds, reversedIds, 'Activities must match reversed order');
  });

  test('5. Budget Recalculation & Category Metrics', async () => {
    const createRes = await fetch(`${API_BASE}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Budget Test Voyage',
        destinationId: 'paris',
        startDate: new Date('2026-08-01').toISOString(),
        endDate: new Date('2026-08-03').toISOString(),
        budget: 'MODERATE',
      }),
    });
    const trip = await createRes.json();
    
    // Initial cost sum
    let initialCost = 0;
    trip.dayPlans.forEach((dp: any) => {
      dp.activities.forEach((act: any) => {
        initialCost += act.costMin || 0;
      });
    });

    // Add high-cost activity ($250)
    await fetch(`${API_BASE}/trips/${trip.id}/activities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayPlanId: trip.dayPlans[0].id,
        activity: {
          title: 'Fine Dining Gastronomy Experience',
          type: 'restaurant',
          startTime: '20:00',
          costMin: 250,
        },
      }),
    });

    const refreshed = await fetch(`${API_BASE}/trips/${trip.id}`).then(r => r.json());
    let newCost = 0;
    refreshed.dayPlans.forEach((dp: any) => {
      dp.activities.forEach((act: any) => {
        newCost += act.costMin || 0;
      });
    });

    assert.strictEqual(newCost, initialCost + 250, 'Total budget must accurately reflect the newly added activity cost');
  });

  test('6. End-to-End Workflow: Create -> Draft -> Edit -> Inspect -> Reopen', async () => {
    // Step 1: Create trip via API
    const tripPayload = {
      title: 'E2E Full Roam Journey',
      destinationId: 'tokyo',
      startDate: new Date('2026-10-15').toISOString(),
      endDate: new Date('2026-10-18').toISOString(),
      budget: 'LUXURY',
      travelStyle: 'CULTURE',
      companions: 3,
    };
    const createdTrip = await fetch(`${API_BASE}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tripPayload),
    }).then(r => r.json());

    assert.ok(createdTrip.id, 'Created trip has ID');

    // Step 2: Edit Day 1 Notes
    const updatedDayPlans = createdTrip.dayPlans.map((dp: any, idx: number) => {
      if (idx === 0) {
        return { ...dp, notes: 'Day 1: Arrive at Haneda, private transfer to Shinjuku.' };
      }
      return dp;
    });

    const saveRes = await fetch(`${API_BASE}/trips/${createdTrip.id}/itinerary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayPlans: updatedDayPlans }),
    });
    assert.strictEqual(saveRes.status, 201, 'Itinerary update should succeed');

    // Step 3: Reopen trip and verify complete persistence
    const reopenedTrip = await fetch(`${API_BASE}/trips/${createdTrip.id}`).then(r => r.json());
    assert.strictEqual(reopenedTrip.id, createdTrip.id);
    assert.strictEqual(reopenedTrip.dayPlans[0].notes, 'Day 1: Arrive at Haneda, private transfer to Shinjuku.');
    assert.ok(reopenedTrip._storage, 'Storage indicator must be present on reopened trip');
  });
});
