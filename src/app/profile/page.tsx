"use client"
import { useState } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/react";
import { useForm, SubmitHandler } from 'react-hook-form'

interface IProfileData {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    bio: string;
}

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false)
    const { register, handleSubmit, formState: { errors } } = useForm<IProfileData>()
    const onSubmit: SubmitHandler<IProfileData> = (data) => { console.log(data); setIsEditing(false) }
    console.log(errors)
    return (
        <Card className="min-w-4xl min-h-2xl">
            <CardHeader>
                <div>
                    <h1>Profile</h1>
                    <p>Customize your profile</p>
                </div>
            </CardHeader>
            <CardBody>
                <form className="grid gap-2" onSubmit={handleSubmit(onSubmit)}>
                    <div className='grid grid-cols-2 gap-2'>
                        <div>
                            <Input {...register("firstName", { required: 'First name is required!', minLength: { value: 4, message: 'First name must be at least 4 characters' }, maxLength: { value: 255, message: 'First name must be less than 255 characters' } })} variant='bordered' color="primary" placeholder='John' label='First name'></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.firstName?.message}</p>
                        </div>
                        <div>
                            <Input {...register("lastName")} variant='bordered' color="primary" placeholder='Doe' label='Last name'></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.lastName?.message}</p>
                        </div>
                        <div><Input {...register("email", { required: 'Email is required!', pattern: { value: /\S+@\S+\.\S+/, message: 'Please enter a valid email address' } })} variant='bordered' color="primary" placeholder='johndoe@gmail.com' label='Email' type="email"></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.email?.message}</p>
                        </div>
                        <div>
                            <Input {...register("address")} variant='bordered' color="primary" placeholder='123 Main Street' label='Address'></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.address?.message}</p>
                        </div>
                    </div>
                    <Textarea {...register("bio")} variant='bordered' color="secondary" label='Bio' placeholder="Studied computer science at MIT" isClearable />
                    <p className="text-red-500 text-xs pl-2">{errors.bio?.message}</p>
                    <div>

                        {!isEditing && <Button color="primary" onPress={() => setIsEditing(true)}>
                            Edit
                        </Button>}
                        {isEditing && <Button color="secondary" type="submit">Save </Button>}
                    </div>
                </form>

            </CardBody>

        </Card >

    )
}