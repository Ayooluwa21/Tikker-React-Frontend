import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
  }, [isAuthenticated, navigate]);

  const initialValues = {
    role: 'user',
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    eventTypes: '',
    website: '',
    description: '',
  };

  const validationSchema = Yup.object().shape({
    role: Yup.string().oneOf(['user', 'organizer']).required(),
    name: Yup.string().min(2, 'Too short').required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(6, 'Minimum 6 chars').required('Required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Required'),
    companyName: Yup.string().when('role', {
      is: 'organizer',
      then: Yup.string().required('Company name is required for organizers'),
      otherwise: Yup.string().notRequired(),
    }),
    eventTypes: Yup.string().when('role', {
      is: 'organizer',
      then: Yup.string().required('Please list event types you host'),
      otherwise: Yup.string().notRequired(),
    }),
    website: Yup.string().when('role', {
      is: 'organizer',
      then: Yup.string().url('Invalid URL').notRequired(),
      otherwise: Yup.string().notRequired(),
    }),
    description: Yup.string().when('role', {
      is: 'organizer',
      then: Yup.string().min(10, 'Too short').notRequired(),
      otherwise: Yup.string().notRequired(),
    }),
  });

  const onSubmit = async (values, { setSubmitting, setErrors }) => {
    try {
      const payload = { ...values };
      // For multi-value eventTypes allow comma-separated strings
      if (payload.eventTypes) {
        payload.eventTypes = payload.eventTypes.split(',').map((s) => s.trim());
      }
      await register(payload);
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err.message || 'Registration failed' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <h1 className="text-3xl font-bold text-primary-600 mb-6">Register</h1>

      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
        {({ values, isSubmitting, errors, setFieldValue }) => (
          <Form className="space-y-4 bg-white p-6 rounded-lg shadow">
            {errors.general && <div className="text-red-600">{errors.general}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <Field type="radio" name="role" value="user" />
                  <span>User</span>
                </label>
                <label className="flex items-center gap-2">
                  <Field type="radio" name="role" value="organizer" />
                  <span>Organizer</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
              <Field name="name" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              <div className="text-sm text-red-600 mt-1"><ErrorMessage name="name" /></div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <Field name="email" type="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              <div className="text-sm text-red-600 mt-1"><ErrorMessage name="email" /></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <Field name="password" type="password" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                <div className="text-sm text-red-600 mt-1"><ErrorMessage name="password" /></div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <Field name="confirmPassword" type="password" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                <div className="text-sm text-red-600 mt-1"><ErrorMessage name="confirmPassword" /></div>
              </div>
            </div>

            {values.role === 'organizer' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <Field name="companyName" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  <div className="text-sm text-red-600 mt-1"><ErrorMessage name="companyName" /></div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Types (comma separated)</label>
                  <Field name="eventTypes" placeholder="e.g. concerts, conferences" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  <div className="text-sm text-red-600 mt-1"><ErrorMessage name="eventTypes" /></div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Website (optional)</label>
                  <Field name="website" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  <div className="text-sm text-red-600 mt-1"><ErrorMessage name="website" /></div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">About your organisation (optional)</label>
                  <Field as="textarea" name="description" rows="3" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition">
              {isSubmitting ? 'Registering...' : 'Register'}
            </button>
          </Form>
        )}
      </Formik>

      <div className="mt-4 text-center text-sm text-gray-600">
        Already have an account? <a href="/login" className="text-blue-600 hover:underline">Login</a>
      </div>
    </div>
  );
}
