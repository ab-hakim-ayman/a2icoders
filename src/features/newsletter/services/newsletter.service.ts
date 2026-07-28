import I18n from "@/shared/components/I18n";
import { Prisma } from "@prisma/client";
import { newsletterRepository } from "../repositories/newsletter.repository";
import { AppError } from "@/core/server/http/errors";
import {
  SubscribePayload,
  UpdateNewsletterPayload,
  NewsletterQueryValidated,
} from "../types/newsletter.types";

export const newsletterService = {
  async getAll(params: NewsletterQueryValidated) {
    return newsletterRepository.findAll(params);
  },

  async getById(id: string) {
    const subscriber = await newsletterRepository.findById(id);
    if (!subscriber) throw AppError.notFound("Subscriber not found");
    return subscriber;
  },

  async subscribe(data: SubscribePayload) {
    const existing = await newsletterRepository.findByEmail(data.email);
    if (existing && existing.status === "SUBSCRIBED") {
      throw AppError.conflict("Email already subscribed");
    }
    if (existing && existing.status !== "SUBSCRIBED") {
      return newsletterRepository.update(existing.id, {
        status: "SUBSCRIBED",
        unsubscribedAt: null,
      });
    }
    return newsletterRepository.create({ email: data.email, status: "SUBSCRIBED" });
  },

  async initiateUnsubscribe(email: string) {
    const existing = await newsletterRepository.findByEmail(email);
    if (!existing) {
      throw AppError.notFound("Email is not subscribed to our newsletter");
    }
    if (existing.status === "UNSUBSCRIBED") {
      throw AppError.badRequest("Email is already unsubscribed");
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins expiry

    await newsletterRepository.update(existing.id, {
      unsubscribeToken: otp,
      unsubscribeTokenExpiresAt: expiresAt,
    });

    // Send email (dynamic import to avoid circular dependencies if any, or just import at top)
    const { sendUnsubscribeOtpEmail } = await import("@/core/server/mail");
    await sendUnsubscribeOtpEmail({ to: email, otp });

    return { success: true, message: "Verification code sent to email" };
  },

  async verifyUnsubscribe(email: string, token: string) {
    const existing = await newsletterRepository.findByEmail(email);
    if (!existing) {
      throw AppError.notFound("Email not found");
    }
    if (existing.status === "UNSUBSCRIBED") {
      throw AppError.badRequest("Email is already unsubscribed");
    }
    if (!existing.unsubscribeToken || !existing.unsubscribeTokenExpiresAt) {
      throw AppError.badRequest("No unsubscription request found. Please initiate again.");
    }

    if (existing.unsubscribeToken !== token) {
      throw AppError.badRequest("Invalid verification code");
    }

    if (new Date() > existing.unsubscribeTokenExpiresAt) {
      throw AppError.badRequest("Verification code has expired. Please initiate again.");
    }

    return newsletterRepository.update(existing.id, {
      status: "UNSUBSCRIBED",
      unsubscribedAt: new Date(),
      unsubscribeToken: null,
      unsubscribeTokenExpiresAt: null,
    });
  },

  async update(id: string, data: UpdateNewsletterPayload) {
    const existing = await newsletterRepository.findById(id);
    if (!existing) throw AppError.notFound("Subscriber not found");

    const updateData: Prisma.NewsletterUpdateInput = { status: data.status };
    return newsletterRepository.update(id, updateData);
  },

  async delete(id: string) {
    const existing = await newsletterRepository.findById(id);
    if (!existing) throw AppError.notFound("Subscriber not found");
    return newsletterRepository.hardDelete(id);
  },
};
