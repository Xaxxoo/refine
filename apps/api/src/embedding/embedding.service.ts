import { Injectable, Logger } from "@nestjs/common";
import { AiService } from "../ai/ai.service";
import { User } from "../users/entities/user.entity";

@Injectable()
export class EmbeddingService {
  private readonly logger = new Logger(EmbeddingService.name);

  constructor(private readonly aiService: AiService) {}

  async generateEmbedding(interests: string[]): Promise<number[]> {
    const input = interests.join(", ");

    this.logger.debug(`Generating embedding for: "${input}"`);

    const embedding = await this.aiService.generateEmbedding(input);

    this.logger.debug(`Generated embedding with ${embedding.length} dimensions`);
    return embedding;
  }

  async generateProfileEmbedding(user: Partial<User>): Promise<number[]> {
    const parts: string[] = [];

    if (user.selfDescription) parts.push(user.selfDescription);
    if (user.bio) parts.push(user.bio);
    if (user.interests?.length) parts.push(`Interests: ${user.interests.join(", ")}`);
    if (user.religion) parts.push(`Religion: ${user.religion}`);
    if (user.relationshipIntention) parts.push(`Looking for: ${user.relationshipIntention}`);
    if (user.education) parts.push(`Education: ${user.education}`);
    if (user.occupation) parts.push(`Career: ${user.occupation}`);
    if (user.smoking) parts.push(`Smoking: ${user.smoking}`);
    if (user.drinking) parts.push(`Drinking: ${user.drinking}`);
    if (user.children) parts.push(`Children: ${user.children}`);

    const text = parts.join(". ");
    if (!text) {
      this.logger.debug("No semantic fields to embed for profile");
      return [];
    }

    this.logger.debug(`Generating profile embedding for text: "${text.substring(0, 100)}..."`);
    return this.aiService.generateEmbedding(text);
  }
}
