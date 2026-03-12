import { z } from "zod";

export const signupInput=z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().optional(),
    bio: z.string().optional(),          // Added for profile
    affiliation: z.string().optional(),  // Added for networking
})

export const signinInput=z.object({
    email: z.string().email(),
    password: z.string().min(6),
})

export const createBlogInput=z.object({
    title: z.string().min(3),
    content: z.string().min(10),
    imagelink: z.string().optional(),    // Matches Prisma schema
    tags: z.array(z.string()).optional() // Added for clustering model
})

export const updateBlogInput=z.object({
    id: z.string(),
    title: z.string().min(3),
    content: z.string().min(10),
    imagelink: z.string().optional(),
    tags: z.array(z.string()).optional()
})

//type inferance 
export type SignupInput= z.infer<typeof signupInput>;
export type SigninInput= z.infer<typeof signinInput>;
export type CreateBlogInput= z.infer<typeof createBlogInput>;
export type UpdateBlogInput= z.infer<typeof updateBlogInput>;