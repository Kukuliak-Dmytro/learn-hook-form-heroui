"use client";
import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody } from "@heroui/card";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations('home');

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-center items-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            {t('title')}
          </h1>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">
              {t('getStarted')}
            </h2>
          </CardHeader>
          <CardBody>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {t('description')}
            </p>
            <div className="flex gap-4">
              <Link href="/auth/login">
                <Button color="primary">
                  {t('signIn')}
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button color="secondary" variant="bordered">
                  {t('createAccount')}
                </Button>
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}