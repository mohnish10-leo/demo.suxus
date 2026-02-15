export const MOCK_TEST_CASES = [
    {
        id: "TC-001",
        title: "Verify User Registration with Valid Data",
        preconditions: "User is on the registration page.",
        steps: [
            "Enter a valid email address.",
            "Enter a strong password matching criteria.",
            "Click 'Register' button."
        ],
        expected_result: "User should be registered successfully and redirected to dashboard.",
        type: "functional"
    },
    {
        id: "TC-002",
        title: "Verify Login with Invalid Credentials",
        preconditions: "User is on the login page.",
        steps: [
            "Enter an unregistered email.",
            "Enter any password.",
            "Click 'Login' button."
        ],
        expected_result: "Error message 'Invalid credentials' should be displayed.",
        type: "negative"
    },
    {
        id: "TC-003",
        title: "Verify Password Reset Link Generation",
        preconditions: "User is on the forgot password page.",
        steps: [
            "Enter a registered email address.",
            "Click 'Send Reset Link'."
        ],
        expected_result: "Success message shown and email received with valid token.",
        type: "functional"
    }
];
