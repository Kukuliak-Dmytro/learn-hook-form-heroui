"use client";
import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { ThemeSwitcher } from "@/components/atoms/theme-switcher";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-900">Welcome</h1>
          <ThemeSwitcher />
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Get Started</h2>
          </CardHeader>
          <CardBody>
            <p className="text-gray-600 mb-6">
              Welcome to our application. Please sign in or create an account to continue.
            </p>
            <div className="flex gap-4">
              <Link href="/auth/login">
                <Button color="primary">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button color="secondary" variant="bordered">
                  Create Account
                </Button>
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}