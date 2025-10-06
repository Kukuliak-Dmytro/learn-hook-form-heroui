"use client";

import { useForm } from "react-hook-form";
import * as Sentry from "@sentry/nextjs";
import { useState } from "react";

// TypeScript interface for our form data
interface FormData {
    email: string;
    password: string;
    confirmPassword: string;
    age: number;
    terms: boolean;
}

// Custom hook for Sentry integration with React Hook Form
const useSentryForm = () => {
    // Add breadcrumb when form is initialized
    const addFormBreadcrumb = (action: string, fieldName?: string, value?: unknown) => {
        Sentry.addBreadcrumb({
            message: `Form ${action}${fieldName ? ` on field: ${fieldName}` : ''}`,
            category: 'form',
            level: 'info',
            data: {
                action,
                fieldName,
                // Redact sensitive data
                value: fieldName && fieldName.toLowerCase().includes('password') ? '[REDACTED]' : value,
                timestamp: new Date().toISOString()
            }
        });
    };

    // Enhanced error handler that captures form validation errors
    const handleFormError = (errors: Record<string, unknown>, formData: FormData) => {
        Sentry.withScope((scope) => {
            // Set tags for better error grouping
            scope.setTag('errorType', 'form-validation');
            scope.setTag('component', 'registration-form');

            // Set context about the form state
            scope.setContext('formState', {
                hasErrors: Object.keys(errors).length > 0,
                errorFields: Object.keys(errors),
                formData: {
                    // Only include non-sensitive data
                    email: formData.email,
                    age: formData.age,
                    terms: formData.terms
                }
            });

            // Set user context (in a real app, this would come from auth)
            scope.setUser({
                id: 'demo-user',
                username: 'form-learner'
            });

            // Capture the validation error
            Sentry.captureException(new Error(`Form validation failed: ${Object.keys(errors).join(', ')}`));
        });
    };

    return { addFormBreadcrumb, handleFormError };
};

// Main form component demonstrating Sentry integration
export default function SentryHookFormIntegration() {
    const { addFormBreadcrumb, handleFormError } = useSentryForm();
    const [submitAttempted, setSubmitAttempted] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }
    } = useForm<FormData>({
        mode: 'onChange' // Validate on change for better UX
    });

    // Watch password field for confirmation validation
    const password = watch('password');

    // Add breadcrumb when form mounts
    useState(() => {
        addFormBreadcrumb('form initialized');
    });

    // Enhanced submit handler with Sentry integration
    const onSubmit = async (data: FormData) => {
        // Add breadcrumb for form submission attempt
        addFormBreadcrumb('form submission attempted');

        // Use Sentry span to track form submission performance
        await Sentry.startSpan({
            name: 'Form Submission Process',
            op: 'form.submit'
        }, async () => {
            try {
                // Simulate API call
                addFormBreadcrumb('API call initiated', undefined, { endpoint: '/api/register' });

                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1000));

                // Simulate random success/failure for demonstration
                if (Math.random() > 0.5) {
                    throw new Error('Simulated API error: User already exists');
                }

                addFormBreadcrumb('form submission successful');
                setSubmitAttempted(true);

            } catch (error) {
                // Add breadcrumb for API error
                addFormBreadcrumb('API call failed', undefined, { error: error instanceof Error ? error.message : 'Unknown error' });

                // Capture the error with Sentry
                Sentry.withScope((scope) => {
                    scope.setTag('errorType', 'api-error');
                    scope.setContext('formData', {
                        email: data.email,
                        age: data.age,
                        terms: data.terms
                    });
                    Sentry.captureException(error);
                });

                throw error;
            }
        });
    };

    // Handle form errors with Sentry integration
    const onError = (errors: Record<string, unknown>) => {
        addFormBreadcrumb('form validation failed', undefined, { errorCount: Object.keys(errors).length });
        handleFormError(errors, watch());
    };

    return (
        <div className="max-w-lg mx-auto p-5">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">React Hook Form + Sentry Integration</h2>
            <p className="text-gray-600 mb-5">
                This form demonstrates how to integrate Sentry breadcrumbs and error tracking with React Hook Form.
                Open your browser&apos;s developer console to see breadcrumbs being added.
            </p>

            <form onSubmit={handleSubmit(onSubmit, onError)}>
                {/* Email field with breadcrumb tracking */}
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                    </label>
                    <input
                        id="email"
                        type="email"
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address'
                            },
                            onChange: () => addFormBreadcrumb('field changed', 'email')
                        })}
                        onFocus={() => addFormBreadcrumb('field focused', 'email')}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Password field with breadcrumb tracking */}
                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                        Password *
                    </label>
                    <input
                        id="password"
                        type="password"
                        {...register('password', {
                            required: 'Password is required',
                            minLength: {
                                value: 8,
                                message: 'Password must be at least 8 characters'
                            },
                            onChange: () => addFormBreadcrumb('field changed', 'password')
                        })}
                        onFocus={() => addFormBreadcrumb('field focused', 'password')}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.password ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Confirm Password field with custom validation */}
                <div className="mb-4">
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                        Confirm Password *
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        {...register('confirmPassword', {
                            required: 'Please confirm your password',
                            validate: (value) => {
                                if (value !== password) {
                                    addFormBreadcrumb('validation failed', 'confirmPassword', 'passwords do not match');
                                    return 'Passwords do not match';
                                }
                                return true;
                            },
                            onChange: () => addFormBreadcrumb('field changed', 'confirmPassword')
                        })}
                        onFocus={() => addFormBreadcrumb('field focused', 'confirmPassword')}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                {/* Age field with breadcrumb tracking */}
                <div className="mb-4">
                    <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                        Age *
                    </label>
                    <input
                        id="age"
                        type="number"
                        {...register('age', {
                            required: 'Age is required',
                            min: {
                                value: 18,
                                message: 'You must be at least 18 years old'
                            },
                            max: {
                                value: 120,
                                message: 'Please enter a valid age'
                            },
                            onChange: () => addFormBreadcrumb('field changed', 'age')
                        })}
                        onFocus={() => addFormBreadcrumb('field focused', 'age')}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.age ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.age && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.age.message}
                        </p>
                    )}
                </div>

                {/* Terms checkbox with breadcrumb tracking */}
                <div className="mb-5">
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            {...register('terms', {
                                required: 'You must accept the terms and conditions',
                                onChange: () => addFormBreadcrumb('field changed', 'terms')
                            })}
                            onFocus={() => addFormBreadcrumb('field focused', 'terms')}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">I accept the terms and conditions *</span>
                    </label>
                    {errors.terms && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.terms.message}
                        </p>
                    )}
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    onClick={() => addFormBreadcrumb('submit button clicked')}
                    className={`w-full py-3 px-4 rounded-md text-white font-medium transition-colors ${isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        }`}
                >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>

                {submitAttempted && (
                    <div className="mt-4 p-3 bg-green-100 border border-green-200 rounded-md text-green-800">
                        Form submitted successfully! Check your Sentry dashboard for the breadcrumbs and performance data.
                    </div>
                )}
            </form>

            {/* Educational information */}
            <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-md text-sm">
                <h4 className="mt-0 mb-3 font-semibold text-gray-900">What this demonstrates:</h4>
                <ul className="space-y-2 ml-5">
                    <li><strong>Breadcrumbs:</strong> Every form interaction is tracked</li>
                    <li><strong>Error Context:</strong> Validation errors include form state</li>
                    <li><strong>Performance Tracking:</strong> Form submission is measured with spans</li>
                    <li><strong>User Journey:</strong> Complete sequence of user actions is recorded</li>
                    <li><strong>Data Privacy:</strong> Sensitive fields are redacted in breadcrumbs</li>
                </ul>
            </div>
        </div>
    );
}
