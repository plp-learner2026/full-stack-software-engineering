# Community Platform - Design Document

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that interest me.

2. As a registered user, I want to create a community so that I can bring people with similar interests together.

3. As a registered user, I want to search communities by name so that I can easily find a specific community.

4. As a registered user, I want to view the details of a community so that I can understand its purpose before joining.

5. As a registered user, I want to join a community so that I can participate in its activities and discussions.

6. As a community owner, I want to manage my community so that I can maintain its quality and purpose.

7. As a community moderator, I want to moderate community discussions so that members can interact respectfully.

8. As a community member, I want to publish posts and comments so that I can share information and participate in discussions.

9. As a platform administrator, I want to manage users and communities so that the platform remains safe and organized.

## 2. Roles

The platform has two levels of roles: platform-level roles and community-level roles.

### 2.1 Platform-Level Roles

- Platform Administrator: Responsible for managing the entire platform, overseeing users and communities, and maintaining platform-wide rules and security.

- Registered User: A person with an account who can discover communities, create communities, join communities, and participate in discussions.

### 2.2 Community-Level Roles

- Owner: The user who creates and owns a community. The owner has permission to manage community settings, members, and moderators.

- Moderator: A member appointed by the owner to help manage discussions, moderate content, and enforce community rules.

- Member: A user who joins a community and participates in its discussions and activities.

A user's platform-level role is separate from their role in an individual community. For example, a registered user can be an owner in one community and a member in another.

## 3. Entities

The platform uses five main entities.

### 3.1 User

Represents a person registered on the platform.

Fields:
- id: string - Unique identifier for the user.
- fullName: string - User's full name.
- email: string - User's unique email address.
- platformRole: string - The user's platform-level role.
- createdAt: Date - Date and time the user account was created.

### 3.2 Community

Represents a group created on the platform.

Fields:
- id: string - Unique identifier for the community.
- name: string - Name of the community.
- description: string - Explanation of the community's purpose.
- type: string - Category or type of community.
- createdAt: Date - Date and time the community was created.

### 3.3 Membership

Represents the relationship between a user and a community.

Fields:
- id: string - Unique identifier for the membership.
- userId: string - Identifier of the user.
- communityId: string - Identifier of the community.
- role: string - The user's role within that community.
- status: string - Membership status, such as active or pending.
- joinedAt: Date - Date and time the user joined.

### 3.4 Post

Represents content published within a community.

Fields:
- id: string - Unique identifier for the post.
- communityId: string - Identifier of the community where the post was published.
- authorId: string - Identifier of the user who created the post.
- title: string - Title of the post.
- content: string - Main content of the post.
- createdAt: Date - Date and time the post was created.
- updatedAt: Date - Date and time the post was last updated.

### 3.5 Comment

Represents a response to a post.

Fields:
- id: string - Unique identifier for the comment.
- postId: string - Identifier of the post being commented on.
- authorId: string - Identifier of the user who wrote the comment.
- content: string - Text of the comment.
- createdAt: Date - Date and time the comment was created.
- updatedAt: Date - Date and time the comment was last updated.

### Entity Relationships

- A user can belong to many communities through memberships.
- A community can have many members through memberships.
- A community can contain many posts.
- A user can create many posts.
- A post can have many comments.
- A user can create many comments.

## 4. API

All endpoints use the base URL `/api`.

| Method | Endpoint | Description | Expected Response |
|--------|----------|-------------|-------------------|
| GET | /api/communities | Retrieve all communities. | 200 OK |
| GET | /api/communities?search=technology | Search communities by name. | 200 OK |
| GET | /api/communities/:id | Retrieve one community by its ID. | 200 OK or 404 Not Found |
| POST | /api/communities | Create a new community. | 201 Created or 400 Bad Request |

### API Request and Response Details

#### GET /api/communities

Returns all available communities.

An optional `search` query parameter filters communities by name. The search should be case-insensitive.

#### GET /api/communities/:id

Returns the community matching the supplied ID. If no community exists with that ID, the API returns 404 Not Found.

#### POST /api/communities

Accepts a JSON request body containing:

- name: string
- description: string
- type: string

The server generates the unique ID and creation timestamp. A successful request returns 201 Created with the newly created community.

Invalid or missing required input returns 400 Bad Request.

### Implementation Notes

The first version of the Communities module stores community records in an in-memory array inside the service. This means records are lost when the server restarts.

Storage is isolated in the service so that a future migration to MongoDB will not require changes to the controller.
