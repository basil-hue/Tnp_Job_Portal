import fs from 'fs';
import path from 'path';

async function testUpload() {
  try {
    // 1. Login
    const loginRes = await fetch('http://localhost:5001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'Basil@gmail.com', password: 'password123' }) // Assuming default test user password
    });
    
    if (!loginRes.ok) {
      console.log('Login failed', await loginRes.text());
      return;
    }
    
    const { token } = await loginRes.json();
    
    // 2. Upload
    const FormData = (await import('formdata-node')).FormData;
    const { fileFromPath } = await import('formdata-node/file-from-path');
    
    const form = new FormData();
    form.append('resume', await fileFromPath(path.join(process.cwd(), 'test-resume.pdf')));
    
    const uploadRes = await fetch('http://localhost:5001/api/user/resume', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: form as any
    });
    
    console.log('Upload Status:', uploadRes.status);
    console.log('Upload Response:', await uploadRes.text());
    
  } catch (error) {
    console.error('Test error:', error);
  }
}

testUpload();
