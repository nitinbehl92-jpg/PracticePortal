import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

import { DashboardComponent } from './features/dashboard/dashboard.component';
import { authGuard } from './core/guards/auth.guard';
import { authChildGuard } from './core/guards/auth-child.guard';
import { adminGuard } from './core/guards/admin.guard';
// import { AngularLearningComponent } from './features/angular-learning/angular-learning.component';
// import { DotnetLearningComponent } from './features/dotnet-learning/dotnet-learning.component';
// import { SqlLearningComponent } from './features/sql-learning/sql-learning.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
        {
  path: 'admin',
  canActivateChild: [authChildGuard],
   canMatch: [adminGuard],
  children: [
    {
      path: 'users',
      loadComponent: () =>
        import('./features/sql-learning/sql-learning.component')
          .then(m => m.SqlLearningComponent)
    },
    {
      path: 'settings',
      loadComponent: () =>
        import('./features/dotnet-learning/dotnet-learning.component')
          .then(m => m.DotnetLearningComponent)
    }
  ]
},
      {
        path: 'dashboard',
        component: DashboardComponent
      },
       {
        path: 'angular',
        loadChildren: () =>
            import('./features/angular-learning/angular-learning.routes')
            .then(m => m.ANGULAR_ROUTES),
        data: { preload: true }
},
        {
        path: 'dotnet',
        loadComponent: () =>
            import('./features/dotnet-learning/dotnet-learning.component')
            .then(m => m.DotnetLearningComponent)
        },
        {
        path: 'sql',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/sql-learning/sql-learning.component')
            .then(m => m.SqlLearningComponent)
        },
        {
        path: 'login',
        loadComponent: () =>
            import('./features/login/login.component')
            .then(m => m.LoginComponent)
        },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  }
];