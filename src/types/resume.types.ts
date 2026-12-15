import { Types } from "mongoose";

export interface IPersnalInfo {
    fullname: string;
    email: string;
    mobile: string;
    location: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
}


export interface IWorkExperience {
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    description?: string;
}

export interface IProjects {
    title: string;
    description?: string;
    livelink?: string;
    githublink?: string;
    techStack?: string[];
}

export interface IEducation {
    institution: string;
    degree: string;
    startDate: string;
    endDate?: string;
}


export interface IResume {
    _id: string;
    user_id: Types.ObjectId;
    title: string;
    summary: string;
    personalInfo: IPersnalInfo;
    experiences?: IWorkExperience[];
    projects: IProjects[];
    education: IEducation[];
    certifications?: string[];
    skills: string[];
    createdAt?: Date;
    updatedAt?: Date;
}