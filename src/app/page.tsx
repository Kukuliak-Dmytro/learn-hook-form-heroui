"use client";
import Image from "next/image";
import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { Listbox, ListboxItem } from "@heroui/listbox";
import { Checkbox } from "@heroui/checkbox";
import { Radio, RadioGroup } from "@heroui/radio";
import { Switch } from "@heroui/switch";
import { Chip } from "@heroui/chip";
import { Badge } from "@heroui/badge";
import { Avatar } from "@heroui/avatar";
import { Progress } from "@heroui/progress";
import { Spinner } from "@heroui/spinner";
import { ThemeSwitcher } from "@/components/atoms/theme-switcher";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 bg-background">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">HeroUI Component Showcase</h1>
          <ThemeSwitcher />
        </div>

        {/* Buttons Section */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Buttons</h2>
          </CardHeader>
          <CardBody>
            <div className="flex flex-wrap gap-4">
              <Button color="default">Default</Button>
              <Button color="primary">Primary</Button>
              <Button color="secondary">Secondary</Button>
              <Button color="success">Success</Button>
              <Button color="warning">Warning</Button>
              <Button color="danger">Danger</Button>
              <Button variant="bordered" color="primary">Bordered</Button>
              <Button variant="light" color="secondary">Light</Button>
              <Button variant="flat" color="success">Flat</Button>
              <Button variant="ghost" color="warning">Ghost</Button>
            </div>
          </CardBody>
        </Card>

        {/* Form Components */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Form Components</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input
                  label="Email"
                  placeholder="Enter your email"
                  color="primary"
                />
                <Input
                  label="Password"
                  placeholder="Enter password"
                  type="password"
                  color="secondary"
                />
                <Textarea
                  label="Message"
                  placeholder="Enter your message"
                  color="success"
                />
                <div className="space-y-2">
                  <label className="text-sm font-medium">Favorite Animal</label>
                  <Listbox
                    aria-label="Favorite Animal"
                    selectionMode="single"
                    defaultSelectedKeys={["cat"]}
                    className="max-w-xs border-small rounded-medium border-default-200"
                  >
                    <ListboxItem key="cat">Cat</ListboxItem>
                    <ListboxItem key="dog">Dog</ListboxItem>
                    <ListboxItem key="elephant">Elephant</ListboxItem>
                    <ListboxItem key="mouse">Mouse</ListboxItem>
                  </Listbox>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Checkboxes</p>
                  <div className="space-y-2">
                    <Checkbox color="primary">Primary Checkbox</Checkbox>
                    <Checkbox color="secondary">Secondary Checkbox</Checkbox>
                    <Checkbox color="success">Success Checkbox</Checkbox>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Radio Group</p>
                  <RadioGroup color="warning">
                    <Radio value="option1">Option 1</Radio>
                    <Radio value="option2">Option 2</Radio>
                    <Radio value="option3">Option 3</Radio>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Switch color="primary">Primary Switch</Switch>
                  <Switch color="secondary">Secondary Switch</Switch>
                  <Switch color="success">Success Switch</Switch>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Display Components */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Display Components</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium">Chips</h3>
                <div className="flex flex-wrap gap-2">
                  <Chip color="default">Default</Chip>
                  <Chip color="primary">Primary</Chip>
                  <Chip color="secondary">Secondary</Chip>
                  <Chip color="success">Success</Chip>
                  <Chip color="warning">Warning</Chip>
                  <Chip color="danger">Danger</Chip>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Badges</h3>
                <div className="flex flex-wrap gap-4">
                  <Badge content="5" color="primary">
                    <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
                  </Badge>
                  <Badge content="99+" color="danger">
                    <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826712d" />
                  </Badge>
                  <Badge content="New" color="success">
                    <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Progress & Spinner</h3>
                <Progress
                  label="Loading..."
                  value={65}
                  color="primary"
                  className="max-w-md"
                />
                <Progress
                  label="Processing..."
                  value={40}
                  color="secondary"
                  className="max-w-md"
                />
                <div className="flex gap-4">
                  <Spinner color="primary" />
                  <Spinner color="secondary" />
                  <Spinner color="success" />
                  <Spinner color="warning" />
                  <Spinner color="danger" />
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Sample Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
              <p className="text-tiny uppercase font-bold">Daily Mix</p>
              <small className="text-default-500">12 Tracks</small>
              <h4 className="font-bold text-large">Frontend Radio</h4>
            </CardHeader>
            <CardBody className="overflow-visible py-2">
              <Image
                alt="Card background"
                className="object-cover rounded-xl"
                src="https://nextui.org/images/hero-card-complete.jpeg"
                width={270}
                height={180}
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Settings</h4>
            </CardHeader>
            <CardBody>
              <p>Configure your preferences and customize your experience.</p>
            </CardBody>
            <CardFooter>
              <Button color="primary" variant="flat">
                Open Settings
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Profile</h4>
            </CardHeader>
            <CardBody>
              <div className="flex items-center gap-3">
                <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026302d" />
                <div>
                  <p className="font-medium">John Doe</p>
                  <p className="text-small text-default-500">Developer</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Color Palette Preview */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Color Palette Preview</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-default rounded-lg mx-auto"></div>
                <p className="text-sm">Default</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-primary rounded-lg mx-auto"></div>
                <p className="text-sm">Primary</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-secondary rounded-lg mx-auto"></div>
                <p className="text-sm">Secondary</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-success rounded-lg mx-auto"></div>
                <p className="text-sm">Success</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-warning rounded-lg mx-auto"></div>
                <p className="text-sm">Warning</p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-danger rounded-lg mx-auto"></div>
                <p className="text-sm">Danger</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}