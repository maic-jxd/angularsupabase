import { Routes } from "@angular/router";
import { NoteList } from "./note-list/note-list";

export default [
    {
        path: 'notes',
        component: NoteList
    },
    {
        path: '**',
        redirectTo: '/home/notes',
        pathMatch: 'full'
    }
] as Routes