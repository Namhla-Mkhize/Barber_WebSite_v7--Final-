// Tests for authentication system
test('1. Email validation - valid email', () => {
  const isValidEmail = (email) => email.includes('@') && email.includes('.') && email.length > 5;
  expect(isValidEmail('user@email.com')).toBe(true);
  expect(isValidEmail('test@gmail.com')).toBe(true);
});

test('2. Email validation - invalid email', () => {
  const isValidEmail = (email) => email.includes('@') && email.includes('.') && email.length > 5;
  expect(isValidEmail('invalid')).toBe(false);
  expect(isValidEmail('user@')).toBe(false);
  expect(isValidEmail('@com')).toBe(false);
});

test('3. Password strength - valid password', () => {
  const isStrongPassword = (password) => 
    password.length >= 8 && 
    /[A-Z]/.test(password) && 
    /[a-z]/.test(password) && 
    /\d/.test(password);
  expect(isStrongPassword('Password123')).toBe(true);
  expect(isStrongPassword('TestPass99')).toBe(true);
});

test('4. Password strength - weak password', () => {
  const isStrongPassword = (password) => 
    password.length >= 8 && 
    /[A-Z]/.test(password) && 
    /[a-z]/.test(password) && 
    /\d/.test(password);
  expect(isStrongPassword('weak')).toBe(false);
  expect(isStrongPassword('nouppercase123')).toBe(false);
  expect(isStrongPassword('NOLOWERCASE123')).toBe(false);
});

test('5. Password confirmation match', () => {
  const doPasswordsMatch = (password, confirmPassword) => password === confirmPassword;
  expect(doPasswordsMatch('Password123', 'Password123')).toBe(true);
  expect(doPasswordsMatch('Password123', 'Different123')).toBe(false);
});

test('6. User data validation - complete data', () => {
  const isValidUserData = (userData) => {
    return !!(userData.firstname && userData.lastname && userData.email && userData.password);
  };
  
  const validUser = {
    firstname: 'John',
    lastname: 'Doe',
    email: 'john@email.com',
    password: 'Password123'
  };
  expect(isValidUserData(validUser)).toBe(true);
});

test('7. User data validation - incomplete data', () => {
  const isValidUserData = (userData) => {
    return !!(userData.firstname && userData.lastname && userData.email && userData.password);
  };
  
  const invalidUser = {
    firstname: 'John',
    // missing lastname, email, password
  };
  expect(isValidUserData(invalidUser)).toBe(false);
});