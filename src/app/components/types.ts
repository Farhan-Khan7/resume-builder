export type Theme = 'light' | 'dark'
export type AuthMode = 'login' | 'register'
export type EditorSection = 'summary' | 'personal' | 'experience' | 'education' | 'projects' | 'skills'

export type Resume = {
  _id: string
  title: string
  summary: string
  personalInfo: {
    fullname?: string
    email?: string
    mobile?: string
    location?: string
    linkedin?: string
    github?: string
    portfolio?: string
  }
  experiences: { company: string; position: string; startDate: string; endDate?: string; description?: string }[]
  projects: { title: string; description?: string; livelink?: string; githublink?: string; techStack?: string[] }[]
  education: { institution: string; degree: string; startDate: string; endDate?: string }[]
  skills: string[]
  certifications?: string[]
}

export type User = { name: string; email: string }
export const emptyResume: Resume = {
  _id: '',
  title: '',
  summary: '',
  personalInfo: {},
  experiences: [],
  projects: [],
  education: [],
  skills: [],
  certifications: [],
}
