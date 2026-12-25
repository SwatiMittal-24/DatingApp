import { Routes } from '@angular/router';
import { MembersDetailed } from '../features/members/members-detailed/members-detailed';
import { MembersList } from '../features/members/members-list/members-list';
import { Home } from '../features/home/home';
import { Messages } from '../features/messages/messages';
import { Lists } from '../features/lists/lists';
import { authGuard } from '../core/guards/auth-guard';

export const routes: Routes = [
    { path: '', component: Home },
    {
        path: '',
        runGuardsAndResolvers: 'always',
        canActivate: [authGuard],
        children: [
            { path: 'members/:id', component: MembersDetailed },
            { path: 'messages', component: Messages },
            { path: 'lists', component: Lists },
        ]
    },
    { path: 'members', component: MembersList, canActivate: [authGuard] },
    { path: '**', component: Home }
];
