import React from 'react';
import { useForm } from 'react-hook-form';
import { DevTool } from '@hookform/devtools';

const ContactUs = () => {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors }
    } = useForm();

    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };

    return (
        <div className="container-fluid py-5" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-md-10">
                        <div className="card shadow-lg border-0">
                            <div className="card-header bg-primary text-white text-center py-4">
                                <h2 className="mb-0">Contact Us</h2>
                            </div>
                            <div className="card-body p-5">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="name" className="form-label fw-bold">Name:</label>
                                            <input
                                                id="name"
                                                type="text"
                                                className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`}
                                                {...register('name', { required: 'Name is required' })}
                                            />
                                            {errors.name && <div className="text-danger mt-2">{errors.name.message}</div>}
                                        </div>

                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="email" className="form-label fw-bold">Email:</label>
                                            <input
                                                id="email"
                                                type="email"
                                                className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
                                                {...register('email', {
                                                    required: 'Email is required',
                                                    pattern: {
                                                        value: /^\S+@\S+$/i,
                                                        message: 'Invalid email address'
                                                    }
                                                })}
                                            />
                                            {errors.email && <div className="text-danger mt-2">{errors.email.message}</div>}
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="subject" className="form-label fw-bold">Subject:</label>
                                        <input
                                            id="subject"
                                            type="text"
                                            className={`form-control form-control-lg ${errors.subject ? 'is-invalid' : ''}`}
                                            {...register('subject', { required: 'Subject is required' })}
                                        />
                                        {errors.subject && <div className="text-danger mt-2">{errors.subject.message}</div>}
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="message" className="form-label fw-bold">Message:</label>
                                        <textarea
                                            id="message"
                                            rows="6"
                                            className={`form-control form-control-lg ${errors.message ? 'is-invalid' : ''}`}
                                            {...register('message', { required: 'Message is required' })}
                                        />
                                        {errors.message && <div className="text-danger mt-2">{errors.message.message}</div>}
                                    </div>

                                    <div className="text-center">
                                        <button type="submit" className="btn btn-primary btn-lg px-5 py-3">
                                            Send Message
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <DevTool control={control} />
        </div>
    );
};

export default ContactUs;