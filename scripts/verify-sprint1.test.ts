import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('Sprint 1 Safeguards & Architecture Verification', () => {

  test('1. Security: Client bundles contain zero exposed private API keys', () => {
    const webSrcDir = path.resolve(__dirname, '../apps/web/src');
    
    function scanDir(dir: string, fileList: string[] = []): string[] {
      const files = fs.readdirSync(dir);
      for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
          scanDir(fullPath, fileList);
        } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
          fileList.push(fullPath);
        }
      }
      return fileList;
    }

    const allWebFiles = scanDir(webSrcDir);
    const forbiddenPatterns = [
      /process\.env\.OPENAI_API_KEY/,
      /process\.env\.ANTHROPIC_API_KEY/,
      /process\.env\.GEMINI_API_KEY/,
      /process\.env\.SUPABASE_JWT_SECRET/,
      /process\.env\.DATABASE_URL/,
      /NEXT_PUBLIC_.*API_KEY/,
    ];

    for (const filePath of allWebFiles) {
      const content = fs.readFileSync(filePath, 'utf-8');
      for (const pattern of forbiddenPatterns) {
        assert.equal(
          pattern.test(content),
          false,
          `Security violation: ${pattern} found in client file: ${filePath}`
        );
      }
    }
  });

  test('2. Security: AIProviderConfig does not allow client-side apiKey', () => {
    const providerTypesPath = path.resolve(__dirname, '../apps/web/src/lib/ai/types/provider.types.ts');
    const content = fs.readFileSync(providerTypesPath, 'utf-8');
    assert.equal(
      content.includes('apiKey?: string'),
      false,
      'apiKey field must not exist in frontend AIProviderConfig'
    );
  });

  test('3. Port & Gateway Consistency: Port 3001 is standardized', () => {
    const apiClientPath = path.resolve(__dirname, '../apps/web/src/lib/api-client.ts');
    const apiClientContent = fs.readFileSync(apiClientPath, 'utf-8');
    assert.ok(
      apiClientContent.includes('3001'),
      'apiClient must default to port 3001'
    );

    const apiMainPath = path.resolve(__dirname, '../apps/api/src/main.ts');
    const apiMainContent = fs.readFileSync(apiMainPath, 'utf-8');
    assert.ok(
      apiMainContent.includes('port = process.env.PORT || 3001'),
      'main.ts must default to port 3001'
    );

    const plannerSessionPath = path.resolve(__dirname, '../apps/web/src/lib/ai/planner/PlannerSession.ts');
    const plannerSessionContent = fs.readFileSync(plannerSessionPath, 'utf-8');
    assert.ok(
      plannerSessionContent.includes('socketBase') && plannerSessionContent.includes('/ai'),
      'PlannerSession must extract host and target /ai WebSocket namespace'
    );
  });

  test('4. Auth Safeguard: Dev mock authentication is explicit and protected', () => {
    const serverAuthPath = path.resolve(__dirname, '../apps/web/src/lib/supabase/server.ts');
    const serverAuthContent = fs.readFileSync(serverAuthPath, 'utf-8');
    assert.ok(
      serverAuthContent.includes('your-project.supabase.co'),
      'server.ts must detect placeholder project URLs'
    );

    const clientAuthPath = path.resolve(__dirname, '../apps/web/src/lib/supabase/client.ts');
    const clientAuthContent = fs.readFileSync(clientAuthPath, 'utf-8');
    assert.ok(
      clientAuthContent.includes('your-project.supabase.co'),
      'client.ts must detect placeholder project URLs'
    );

    const guardPath = path.resolve(__dirname, '../apps/api/src/modules/auth/supabase.guard.ts');
    const guardContent = fs.readFileSync(guardPath, 'utf-8');
    assert.ok(
      guardContent.includes("process.env.NODE_ENV === 'production'") && guardContent.includes('UnauthorizedException'),
      'SupabaseGuard must reject mock bypass in production'
    );
  });

  test('5. Destination Database Integrity: 209 destinations verified', () => {
    const indexPath = path.resolve(__dirname, '../apps/web/public/data/destinations/destinations-index.json');
    assert.ok(fs.existsSync(indexPath), 'destinations-index.json must exist');

    const destinations = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    assert.equal(destinations.length, 209, 'Must contain exactly 209 destinations');

    for (const d of destinations) {
      assert.ok(d.id, 'Destination must have id');
      assert.ok(d.name, 'Destination must have name');
      assert.ok(d.coverImage, `Destination ${d.name} must have coverImage`);
      assert.ok(d.coverImage.startsWith('https://'), `Cover image must be https: ${d.coverImage}`);
    }
  });

});
