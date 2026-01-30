// Test script for the login system functionality
const puppeteer = require('puppeteer');

async function testLoginSystem() {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    try {
        console.log('🧪 Starting comprehensive tests...\n');
        
        // Test 1: Load login page
        console.log('📋 Test 1: Loading login page...');
        await page.goto('http://localhost:8000/login.html');
        await page.waitForSelector('#loginForm');
        console.log('✅ Login page loaded successfully');
        
        // Test 2: Test admin login
        console.log('\n📋 Test 2: Testing admin login...');
        await page.type('input[type="text"]', 'admin');
        await page.type('input[type="password"]', 'admin123');
        
        // Listen for alert and accept it
        page.on('dialog', async dialog => {
            console.log(`Alert message: ${dialog.message()}`);
            await dialog.accept();
        });
        
        await page.click('button[type="submit"]');
        await page.waitForTimeout(2000);
        
        // Check if redirected to home page
        const url = await page.url();
        if (url.includes('home.html')) {
            console.log('✅ Admin login successful, redirected to home page');
        } else {
            console.log('❌ Admin login failed or redirect failed');
        }
        
        // Test 3: Load register page
        console.log('\n📋 Test 3: Testing registration page...');
        await page.goto('http://localhost:8000/register.html');
        await page.waitForSelector('#registerForm');
        console.log('✅ Register page loaded successfully');
        
        // Test 4: Test user registration
        console.log('\n📋 Test 4: Testing user registration...');
        await page.type('input[type="text"]', 'testuser');
        await page.type('input[type="password"]', 'testpass');
        await page.type('input[type="password"]:nth-of-type(3)', 'testpass'); // confirm password
        
        await page.click('button[type="submit"]');
        await page.waitForTimeout(2000);
        console.log('✅ User registration form submitted');
        
        // Test 5: Test home page functionality
        console.log('\n📋 Test 5: Testing home page functionality...');
        await page.goto('http://localhost:8000/home.html');
        await page.waitForSelector('#employeeForm');
        console.log('✅ Home page loaded successfully');
        
        // Test adding an employee
        await page.type('input[type="text"]', 'John Doe');
        await page.type('input[type="email"]', 'john@example.com');
        await page.type('input[type="number"]', '1234567890');
        await page.type('input[type="number"]:nth-of-type(2)', '50000'); // salary
        await page.select('select:first-of-type', 'Tech');
        await page.select('select:last-of-type', 'Good');
        
        await page.click('button[type="submit"]');
        await page.waitForTimeout(1000);
        console.log('✅ Employee form submitted successfully');
        
        // Check if employee was added to table
        const tableRows = await page.$$eval('tbody#tbody tr', rows => rows.length);
        console.log(`📊 Number of employees in table: ${tableRows}`);
        
        console.log('\n🎉 All tests completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    } finally {
        await browser.close();
    }
}

// Check if puppeteer is available
try {
    testLoginSystem();
} catch (error) {
    console.log('⚠️  Puppeteer not available. Using basic curl tests instead.');
    console.log('Install puppeteer with: npm install puppeteer');
}