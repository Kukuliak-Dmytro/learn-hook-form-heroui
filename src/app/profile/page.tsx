"use client"
import { useState } from "react";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/react";
interface IProfileData {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    bio: string;
}

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false)
    return (
        <Card className="min-w-4xl min-h-2xl">
            <CardHeader>
                <div>
                    <h1>Profile</h1>
                    <p>Customize your profile</p>
                </div>
            </CardHeader>
            <CardBody>
                <form className="grid gap-2">
                    <div className='grid grid-cols-2 gap-2'>
                        <Input variant='bordered' color="primary" placeholder='John' label='First name'></Input>
                        <Input variant='bordered' color="primary" placeholder='Doe' label='Last name'></Input>
                        <Input variant='bordered' color="primary" placeholder='johndoe@gmail.com' label='Email' type="email"></Input>
                        <Input variant='bordered' color="primary" placeholder='123 Main Street' label='Address'></Input>
                    </div>
                    <Textarea variant='bordered' color="secondary" label='Bio' placeholder="Studied computer science at MIT" isClearable />
                    <div>
                        <Button color="primary" onPress={() => setIsEditing(!isEditing)}>
                            {isEditing ? "Save" : "Edit"}
                        </Button>
                    </div>
                </form>

            </CardBody>

        </Card >

    )
}