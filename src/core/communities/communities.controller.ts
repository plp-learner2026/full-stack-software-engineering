import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import type { Community } from './community.type';
import { CommunitiesService } from './communities.service';

type CreateCommunityInput = Pick<
  Community,
  'name' | 'description' | 'type'
>;

@Controller('communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query('search') search?: string): Community[] {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() input: CreateCommunityInput): Community {
    return this.communitiesService.create(input);
  }
}
