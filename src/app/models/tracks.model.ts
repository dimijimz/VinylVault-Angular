export interface Track {
    // Absent on tracks the user has just typed into a form - the API assigns
    // the id on insert - so it is optional. GET /albums does return it.
    trackId?: number;
    title: string;
    number: number;
    video: string;
    lyrics: string;
}
