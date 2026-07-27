import I18n from "@/shared/components/I18n";
import { AppError } from "@/core/server/http/errors";
import { bumpPublicCacheVersion } from "@/core/server/cache";
import { teamMemberRepository } from "../repositories/team-member.repository";
import { teamRepository } from "@/features/team/server";
import { userRepository } from "@/features/user/server";
import {
  CreateTeamMemberPayload,
  UpdateTeamMemberPayload,
  TeamMemberQueryValidated,
} from "../types/team-member.types";

export const teamMemberService = {
  async getAll(params: TeamMemberQueryValidated) {
    return teamMemberRepository.findAll(params);
  },
  async getById(id: string) {
    const member = await teamMemberRepository.findById(id);
    if (!member) throw AppError.notFound("Team member not found");
    return member;
  },
  async getPublished(limit?: number, teamId?: string) {
    return teamMemberRepository.findPublished(limit, teamId);
  },
  async create(data: CreateTeamMemberPayload) {
    const [team, user] = await Promise.all([
      teamRepository.findById(data.teamId),
      userRepository.findById(data.userId),
    ]);
    if (!team) throw AppError.notFound("Team not found");
    if (!user) throw AppError.notFound("User not found");
    if (user.status !== "ACTIVE")
      throw AppError.badRequest("User must be active before assigning to a team");
    const duplicate = await teamMemberRepository.findByTeamAndUser(data.teamId, data.userId);
    if (duplicate) throw AppError.conflict("This user is already assigned to the selected team");
    const result = await teamMemberRepository.create({
      team: { connect: { id: data.teamId } },
      user: { connect: { id: data.userId } },
      role: data.role,
      order: data.order,
      isVisible: data.isVisible,
    });
    await bumpPublicCacheVersion("teams");
    return result;
  },
  async update(id: string, data: UpdateTeamMemberPayload) {
    const existing = await teamMemberRepository.findById(id);
    if (!existing) throw AppError.notFound("Team member not found");
    const nextTeamId = data.teamId ?? existing.teamId;
    const nextUserId = data.userId ?? existing.userId;
    const [team, user] = await Promise.all([
      nextTeamId ? teamRepository.findById(nextTeamId) : null,
      nextUserId ? userRepository.findById(nextUserId) : null,
    ]);
    if (!team) throw AppError.notFound("Team not found");
    if (!user) throw AppError.notFound("User not found");
    if (user.status !== "ACTIVE")
      throw AppError.badRequest("User must be active before assigning to a team");
    const duplicate = await teamMemberRepository.findByTeamAndUser(nextTeamId, nextUserId);
    if (duplicate && duplicate.id !== id) {
      throw AppError.conflict("This user is already assigned to the selected team");
    }
    const updateData: any = {
      ...(data.role !== undefined ? { role: data.role } : {}),
      ...(data.order !== undefined ? { order: data.order } : {}),
      ...(data.isVisible !== undefined ? { isVisible: data.isVisible } : {}),
      ...(data.teamId !== undefined ? { team: { connect: { id: data.teamId } } } : {}),
      ...(data.userId !== undefined ? { user: { connect: { id: data.userId } } } : {}),
    };
    const result = await teamMemberRepository.update(id, updateData);
    await bumpPublicCacheVersion("teams");
    return result;
  },
  async delete(id: string) {
    const existing = await teamMemberRepository.findById(id);
    if (!existing) throw AppError.notFound("Team member not found");
    const result = await teamMemberRepository.hardDelete(id);
    await bumpPublicCacheVersion("teams");
    return result;
  },
};
