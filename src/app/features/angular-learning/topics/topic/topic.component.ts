import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-topic',
  imports: [RouterLink],
  templateUrl: './topic.component.html',
  styleUrl: './topic.component.scss'
})
export class TopicComponent implements OnInit {

    private route = inject(ActivatedRoute);

    //topicId = this.route.snapshot.paramMap.get('id');

  topicId: string | null = null;
  selectedTab: string | null = null;

ngOnInit() {
  this.route.paramMap.subscribe(params => {
    this.topicId = params.get('id');
  });

    this.route.queryParamMap.subscribe(params => {
    this.selectedTab = params.get('tab');
  });
}

}
