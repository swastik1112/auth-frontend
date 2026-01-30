import { useState } from 'react';
import { Link } from 'react-router-dom';

interface AuthFormProps {
  title: string;
  buttonText: string;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  isLoading: boolean;
  error?: string;
  children: React.ReactNode;
  linkText: string;
  linkTo: string;
}

export default function AuthForm({
  title,
  buttonText,
  onSubmit,
  isLoading,
  error,
  children,
  linkText,
  linkTo,
}: AuthFormProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">{title}</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          {children}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Processing...' : buttonText}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          {linkText}{' '}
          <Link to={linkTo} className="text-indigo-600 hover:underline font-medium">
            here
          </Link>
        </p>
      </div>
    </div>
  );
}