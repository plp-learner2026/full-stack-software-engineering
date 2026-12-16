import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Community } from './community.type';

type CreateCommunityInput = Pick<
  Community,
  'name' | 'description' | 'type'
>;

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    const searchTerm = search?.trim().toLowerCase();

    if (!searchTerm) {
      return [...this.communities];
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(searchTerm),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find(
      (item) => item.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID "${id}" not found`,
      );
    }

    return community;
  }

  create(input: CreateCommunityInput): Community {
    if (
      !input ||
      typeof input.name !== 'string' ||
      !input.name.trim() ||
      typeof input.description !== 'string' ||
      !input.description.trim() ||
      typeof input.type !== 'string' ||
      !input.type.trim()
    ) {
      throw new BadRequestException(
        'Name, description and type are required',
      );
    }

    const community: Community = {
      id: randomUUID(),
      name: input.name.trim(),
      description: input.description.trim(),
      type: input.type.trim(),
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
