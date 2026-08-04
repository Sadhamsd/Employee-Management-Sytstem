const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const User = require('./models/User');
const Employee = require('./models/Employee');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/employee_management_db');
    console.log('[Seed] Database connected successfully.');
  } catch (error) {
    console.error('[Seed Error] Connection failed:', error.message);
    process.exit(1);
  }
};

const sampleEmployees = [
  {
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Engineering',
    designation: 'Senior Full Stack Engineer',
    salary: 115000,
    joiningDate: new Date('2023-01-15'),
    status: 'Active',
  },
  {
    name: 'Marcus Chen',
    email: 'marcus.chen@company.com',
    phone: '+1 (555) 345-6789',
    department: 'Engineering',
    designation: 'Frontend Developer',
    salary: 88000,
    joiningDate: new Date('2023-06-01'),
    status: 'Active',
  },
  {
    name: 'Elena Rostova',
    email: 'elena.rostova@company.com',
    phone: '+1 (555) 456-7890',
    department: 'Design',
    designation: 'Lead UI/UX Designer',
    salary: 95000,
    joiningDate: new Date('2022-11-10'),
    status: 'Active',
  },
  {
    name: 'David Kim',
    email: 'david.kim@company.com',
    phone: '+1 (555) 567-8901',
    department: 'Human Resources',
    designation: 'HR Manager',
    salary: 82000,
    joiningDate: new Date('2021-04-20'),
    status: 'Active',
  },
  {
    name: 'Amanda Brooks',
    email: 'amanda.brooks@company.com',
    phone: '+1 (555) 678-9012',
    department: 'Marketing',
    designation: 'Digital Marketing Strategist',
    salary: 75000,
    joiningDate: new Date('2024-02-01'),
    status: 'Active',
  },
  {
    name: 'Robert Vance',
    email: 'robert.vance@company.com',
    phone: '+1 (555) 789-0123',
    department: 'Finance',
    designation: 'Financial Analyst',
    salary: 91000,
    joiningDate: new Date('2023-09-15'),
    status: 'Active',
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@company.com',
    phone: '+1 (555) 890-1234',
    department: 'Sales',
    designation: 'Account Executive',
    salary: 80000,
    joiningDate: new Date('2022-08-05'),
    status: 'Inactive',
  },
  {
    name: 'James Taylor',
    email: 'james.taylor@company.com',
    phone: '+1 (555) 901-2345',
    department: 'Engineering',
    designation: 'DevOps Specialist',
    salary: 105000,
    joiningDate: new Date('2023-03-22'),
    status: 'Active',
  },
];

const seedData = async () => {
  await connectDB();

  try {
    console.log('[Seed] Clearing existing Users and Employees...');
    await User.deleteMany();
    await Employee.deleteMany();

    console.log('[Seed] Creating default Admin User...');
    const adminUser = await User.create({
      name: 'Admin Manager',
      email: 'admin@example.com',
      password: 'admin123', // Will be hashed automatically by pre-save hook
      role: 'admin',
    });
    console.log(`[Seed] Admin created: ${adminUser.email} (Password: admin123)`);

    console.log('[Seed] Seeding initial employee records...');
    await Employee.insertMany(sampleEmployees);
    console.log(`[Seed] Successfully inserted ${sampleEmployees.length} employee records.`);

    console.log('[Seed] Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error] Database seeding failed:', error.message);
    process.exit(1);
  }
};

seedData();
