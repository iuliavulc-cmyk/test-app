export interface IApiActivity {
    id: string;
    title: string;
    dueDate: string;
    completed: boolean;
}

export interface IApiActivitiesResponse {
    activities: IApiActivity[];
}