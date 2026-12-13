"use client";
import React, { useRef, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import styles from "./Contact.module.css";
import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";
import Link from "next/link";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import { CONTACT_EMAIL, ContactFormValues, ContactSchema, HONEYPOT_FIELD } from "@/lib/contact";

export default function Contact() {
	// Own record of the last send: the form library's isSubmitSuccessful is cleared by reset().
	const [sendState, setSendState] = useState<"idle" | "sent" | "failed">("idle");
	// The honeypot field sits outside the form library, so its value is read straight from the input.
	const honeypotRef = useRef<HTMLInputElement>(null);
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<ContactFormValues>({
		resolver: zodResolver(ContactSchema),
		defaultValues: { firstName: "", lastName: "", email: "", phone: "", message: "" },
	});

	// The message goes to Rahul only. If it can't be sent (server or network), the visitor is told
	// so and given the email address, instead of the form failing silently.
	const onSubmit: SubmitHandler<ContactFormValues> = async (data) => {
		setSendState("idle");
		try {
			const res = await fetch("/api/email", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...data, [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "" }),
			});
			if (!res.ok) throw new Error(`Status ${res.status}`);
			reset();
			setSendState("sent");
		} catch {
			setSendState("failed");
		}
	};

	return (
		<section className="py-16 md:py-[120px] bg-black-1 relative" id="contact">
			<div className="custom-container">
				<div className="grid lg:grid-cols-2 gap-10">
					<FadeInOnView>
						<div className="bg-accent-2 p-5 sm:p-10 rounded-[15px]">
							<div className="section-header !text-left">
									<h2 className="section-header-title">Contact</h2>
									<p>Open to remote full-time and contract roles. Send a message and I will reply by email.</p>
							</div>

							<form noValidate onSubmit={handleSubmit(onSubmit)}>
								{/* Honeypot: moved off-screen (not display:none, which some bots skip), hidden from screen
								    readers and keyboard focus, so people never fill it in. */}
								<div aria-hidden="true" className="absolute left-[-10000px] top-auto w-px h-px overflow-hidden">
									<label htmlFor={HONEYPOT_FIELD}>Website</label>
									<input
										id={HONEYPOT_FIELD}
										name={HONEYPOT_FIELD}
										type="text"
										tabIndex={-1}
										autoComplete="off"
										defaultValue=""
										ref={honeypotRef}
									/>
								</div>
								<div className="grid sm:grid-cols-2 gap-3">
									{/* First Name */}
										<div className={styles.formGroup}>
											<label htmlFor="firstName" className="sr-only">
												First name
											</label>
											<input
												id="firstName"
												type="text"
												placeholder="First name"
												autoComplete="given-name"
												{...register("firstName")}
												aria-invalid={!!errors.firstName}
											/>
											{errors.firstName && (
												<p role="alert" className="text-red-500">
													{errors.firstName.message}
												</p>
											)}
										</div>

									{/* Last Name (optional) */}
										<div className={styles.formGroup}>
											<label htmlFor="lastName" className="sr-only">
												Last name (optional)
											</label>
											<input
												id="lastName"
												type="text"
												placeholder="Last name (optional)"
												autoComplete="family-name"
												{...register("lastName")}
											/>
											{errors.lastName && (
												<p role="alert" className="text-red-500">
													{errors.lastName.message}
												</p>
											)}
										</div>

									{/* Email */}
										<div className={styles.formGroup}>
											<label htmlFor="email" className="sr-only">
												Email
											</label>
											<input
												id="email"
												type="email"
												placeholder="Email address"
												autoComplete="email"
												{...register("email")}
												aria-invalid={!!errors.email}
											/>
											{errors.email && (
												<p role="alert" className="text-red-500">
													{errors.email.message}
												</p>
											)}
										</div>

									{/* Phone */}
										<div className={styles.formGroup}>
											<label htmlFor="phone" className="sr-only">
												Phone (optional)
											</label>
											<input
												id="phone"
												type="tel"
												placeholder="Phone number (optional)"
												autoComplete="tel"
												{...register("phone")}
												aria-invalid={!!errors.phone}
											/>
											{errors.phone && (
												<p role="alert" className="text-red-500">
													{errors.phone.message}
												</p>
											)}
										</div>

									{/* Message + Submit */}
									<div className="sm:col-span-2 flex flex-col gap-3">
											<div className={styles.formGroup}>
												<label htmlFor="message" className="sr-only">
													Message
												</label>
												<textarea
													id="message"
													placeholder="Message"
													rows={5}
													autoComplete="off"
													{...register("message")}
													aria-invalid={!!errors.message}
												/>
												{errors.message && (
													<p role="alert" className="text-red-500">
														{errors.message.message}
													</p>
												)}
											</div>

											<button type="submit" className={styles.formButton} disabled={isSubmitting}>
												{isSubmitting
													? "Sending..."
													: sendState === "sent"
													? "Sent!"
													: "Send Message"}
											</button>
											{sendState === "failed" && (
												<p role="alert" className="text-red-400">
													Sorry, that didn&apos;t send. Please email me at{" "}
													<a href={`mailto:${CONTACT_EMAIL}`} className="underline text-white hover:text-primary">
														{CONTACT_EMAIL}
													</a>
													.
												</p>
											)}
											{sendState === "sent" && (
												<p role="status" className="text-green-400">
													Thanks, your message has been sent. I&apos;ll reply by email.
												</p>
											)}
									</div>
								</div>
							</form>
						</div>
					</FadeInOnView>

					{/* Contact Info */}
					<FadeInOnView className="flex flex-col lg:pt-10">
						<div className="flex flex-col">
							<ul className={styles.contactInfoList}>
								<li className={styles.contactInfoListItem}>
									<div className={styles.contactInfoListIconBox}>
										<PhoneIcon />
									</div>
									<div>
										<p className={styles.textBoxP}>Number</p>
										<Link className={styles.textBoxLink} href="tel:+919843186988">
											(+91) 98431-86988
										</Link>
									</div>
								</li>
								<li className={styles.contactInfoListItem}>
									<div className={styles.contactInfoListIconBox}>
										<MailIcon />
									</div>
									<div>
										<p className={styles.textBoxP}>Email</p>
										<Link className={styles.textBoxLink} href="mailto:imagarwal05@gmail.com">
											imagarwal05@gmail.com
										</Link>
									</div>
								</li>
								<li className={styles.contactInfoListItem}>
									<div className={styles.contactInfoListIconBox}>
										<MapPinIcon />
									</div>
									<div>
										<p className={styles.textBoxP}>Location</p>
										<span className={styles.textBoxLink}>Ahmedabad, India · Remote</span>
									</div>
								</li>
							</ul>
							<div className="mt-10">
								<p className={styles.textBoxP}>Find me on</p>
								<div className="mt-3">
									<SocialLinks />
								</div>
							</div>
						</div>
					</FadeInOnView>
				</div>
			</div>
		</section>
	);
}
