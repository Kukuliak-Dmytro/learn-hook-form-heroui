"use client";
import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { ThemeSwitcher } from "@/components/atoms/theme-switcher";
import MixpanelTest from "@/components/examples/mixpanel-test";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-900">Sentry Learning Lab</h1>
          <ThemeSwitcher />
        </div>

        {/* Welcome Section */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Welcome to Sentry Learning Lab</h2>
          </CardHeader>
          <CardBody>
            <p className="text-gray-600 mb-4">
              This learning environment demonstrates advanced Sentry patterns and integration techniques
              with React Hook Form. Explore the hidden gems that make error monitoring truly powerful.
            </p>
            <div className="flex flex-wrap gap-2">
              <Chip color="primary">Breadcrumbs</Chip>
              <Chip color="secondary">Performance Spans</Chip>
              <Chip color="success">Error Context</Chip>
              <Chip color="warning">Form Integration</Chip>
              <Chip color="danger">Data Privacy</Chip>
            </div>
          </CardBody>
        </Card>

        {/* Demo Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold">Basic Sentry Example</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 mb-4">
                Learn the fundamentals of Sentry integration with breadcrumbs, spans, and error context.
                Perfect for understanding the core concepts.
              </p>
              <ul className="text-sm text-gray-600 space-y-1 mb-4">
                <li>• Error capture and context</li>
                <li>• Breadcrumb tracking</li>
                <li>• Performance monitoring</li>
                <li>• User journey tracking</li>
              </ul>
            </CardBody>
            <CardFooter>
              <Link href="/sentry-example-page">
                <Button color="primary" className="w-full">
                  Try Basic Example
                </Button>
              </Link>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold">React Hook Form Integration</h3>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 mb-4">
                Advanced integration patterns showing how to combine Sentry with React Hook Form
                for comprehensive form monitoring and debugging.
              </p>
              <ul className="text-sm text-gray-600 space-y-1 mb-4">
                <li>• Field-level breadcrumbs</li>
                <li>• Validation error context</li>
                <li>• Form submission tracking</li>
                <li>• Data privacy protection</li>
              </ul>
            </CardBody>
            <CardFooter>
              <Link href="/sentry-form-demo">
                <Button color="secondary" className="w-full">
                  Try Form Integration
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>

        {/* Learning Resources */}
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Learning Resources</h3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Key Concepts</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Breadcrumbs vs Spans</li>
                  <li>• Error Context and Scopes</li>
                  <li>• Custom Fingerprinting</li>
                  <li>• Performance Monitoring</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Best Practices</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Data Privacy Protection</li>
                  <li>• Environment Configuration</li>
                  <li>• Error Boundary Integration</li>
                  <li>• Production Optimization</li>
                </ul>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Mixpanel Testing */}
        <MixpanelTest />

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Quick Actions</h3>
          </CardHeader>
          <CardBody>
            <div className="flex flex-wrap gap-4">
              <Link href="https://dmytro-uz.sentry.io/issues/?project=4510141603709008" target="_blank" rel="noopener noreferrer">
                <Button color="primary" variant="bordered">
                  View Sentry Dashboard
                </Button>
              </Link>
              <Link href="/SENTRY_LEARNING_GUIDE.md" target="_blank" rel="noopener noreferrer">
                <Button color="secondary" variant="bordered">
                  Read Learning Guide
                </Button>
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}