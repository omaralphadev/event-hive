export interface signUpPayload {
    name: string,
    email: string,
    password: string,
    role: "attendee" | "organizer"
}


export interface loginPayload {
    email: string,
    password: string
}