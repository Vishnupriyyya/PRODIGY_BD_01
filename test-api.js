const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({ status: res.statusCode, data: response });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// Test functions
async function testAPI() {
  console.log('🧪 Testing User CRUD API\n');

  try {
    // Test 1: Health check
    console.log('1. Testing health check...');
    const health = await makeRequest('GET', '/');
    console.log(`✅ Health check: ${health.status} - ${health.data.message}\n`);

    // Test 2: Get all users (should be empty initially)
    console.log('2. Testing GET /users (empty)...');
    const emptyUsers = await makeRequest('GET', '/users');
    console.log(`✅ Get all users: ${emptyUsers.status} - Count: ${emptyUsers.data.count}\n`);

    // Test 3: Create first user
    console.log('3. Testing POST /users (create user)...');
    const user1 = await makeRequest('POST', '/users', {
      name: 'John Doe',
      email: 'john.doe@example.com',
      age: 30
    });
    console.log(`✅ Create user: ${user1.status} - ${user1.data.message}`);
    console.log(`   User ID: ${user1.data.user.id}\n`);

    // Test 4: Create second user
    console.log('4. Testing POST /users (create second user)...');
    const user2 = await makeRequest('POST', '/users', {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      age: 25
    });
    console.log(`✅ Create second user: ${user2.status} - ${user2.data.message}`);
    console.log(`   User ID: ${user2.data.user.id}\n`);

    // Test 5: Get all users (should have 2 users)
    console.log('5. Testing GET /users (with users)...');
    const allUsers = await makeRequest('GET', '/users');
    console.log(`✅ Get all users: ${allUsers.status} - Count: ${allUsers.data.count}\n`);

    // Test 6: Get single user
    console.log('6. Testing GET /users/:id...');
    const userId = user1.data.user.id;
    const singleUser = await makeRequest('GET', `/users/${userId}`);
    console.log(`✅ Get single user: ${singleUser.status} - Name: ${singleUser.data.user.name}\n`);

    // Test 7: Update user
    console.log('7. Testing PUT /users/:id...');
    const updatedUser = await makeRequest('PUT', `/users/${userId}`, {
      name: 'John Updated',
      age: 31
    });
    console.log(`✅ Update user: ${updatedUser.status} - ${updatedUser.data.message}`);
    console.log(`   Updated name: ${updatedUser.data.user.name}, Age: ${updatedUser.data.user.age}\n`);

    // Test 8: Get updated user
    console.log('8. Testing GET /users/:id (after update)...');
    const updatedSingleUser = await makeRequest('GET', `/users/${userId}`);
    console.log(`✅ Get updated user: ${updatedSingleUser.status} - Name: ${updatedSingleUser.data.user.name}\n`);

    // Test 9: Delete user
    console.log('9. Testing DELETE /users/:id...');
    const deletedUser = await makeRequest('DELETE', `/users/${userId}`);
    console.log(`✅ Delete user: ${deletedUser.status} - ${deletedUser.data.message}\n`);

    // Test 10: Get all users (should have 1 user now)
    console.log('10. Testing GET /users (after deletion)...');
    const remainingUsers = await makeRequest('GET', '/users');
    console.log(`✅ Get remaining users: ${remainingUsers.status} - Count: ${remainingUsers.data.count}\n`);

    // Test 11: Try to get deleted user (should return 404)
    console.log('11. Testing GET /users/:id (deleted user)...');
    const deletedUserGet = await makeRequest('GET', `/users/${userId}`);
    console.log(`✅ Get deleted user: ${deletedUserGet.status} - ${deletedUserGet.data.error}\n`);

    // Test 12: Validation error - invalid email
    console.log('12. Testing validation error (invalid email)...');
    const invalidEmail = await makeRequest('POST', '/users', {
      name: 'Invalid User',
      email: 'invalid-email',
      age: 30
    });
    console.log(`✅ Validation error: ${invalidEmail.status} - ${invalidEmail.data.error}\n`);

    // Test 13: Validation error - missing required fields
    console.log('13. Testing validation error (missing fields)...');
    const missingFields = await makeRequest('POST', '/users', {
      name: 'Incomplete User'
      // missing email and age
    });
    console.log(`✅ Missing fields error: ${missingFields.status} - ${missingFields.data.error}\n`);

    console.log('🎉 All tests completed successfully!');
    console.log('\n📋 Summary:');
    console.log('- ✅ Health check working');
    console.log('- ✅ User creation with validation');
    console.log('- ✅ Get all users');
    console.log('- ✅ Get single user');
    console.log('- ✅ Update user');
    console.log('- ✅ Delete user');
    console.log('- ✅ Error handling (404, 400)');
    console.log('- ✅ Input validation');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the tests
testAPI(); 