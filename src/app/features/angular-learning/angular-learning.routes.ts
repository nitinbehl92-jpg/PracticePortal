import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/guards/unsaved-changes.guard';

export const ANGULAR_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./angular-learning.component')
        .then(m => m.AngularLearningComponent)
  },
  {
    path: 'fundamentals',
    loadComponent: () =>
      import('./topics/fundamentals/fundamentals.component')
        .then(m => m.FundamentalsComponent)
  },
  {
  path: 'topics/:id',
  loadComponent: () =>
    import('./topics/topic/topic.component')
      .then(m => m.TopicComponent)
  },
 {
  path: 'topic-editor',
  canDeactivate: [unsavedChangesGuard],
  loadComponent: () =>
    import('./topics/topic-editor/topic-editor.component')
      .then(m => m.TopicEditorComponent)
},
{
  path: 'topic-management',
  loadComponent: () =>
    import('./topics/topic-management/topic-management.component')
      .then(m => m.TopicManagementComponent)
}
];