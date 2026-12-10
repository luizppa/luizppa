import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from './../../environments/environment';
import { GithubUser } from '../interfaces/github-user';
import { GithubRepo } from '../interfaces/github-repo';

@Injectable({
  providedIn: 'root'
})
export class GithubService {

  constructor(private http: HttpClient) { }

  public get_profile(user_name: string, callback: (user: GithubUser) => void, callback_error: () => void){
    if(environment.production){
      this.http.get(`${environment.endpoint.github}users/${user_name}`).toPromise()
        .then((res) => {
          callback(res as GithubUser);
        })
        .catch(callback_error);
    }
    else{
      callback({
        id: -1,
        login: 'luizppa',
        name: 'Luiz',
        avatar_url: 'https://avatars.githubusercontent.com/u/17275772?v=4',
        html_url: 'https://github.com/luizppa',
        followers: null,
        following: null,
        public_repos: null,
        public_gists: null,
        bio: 'BCS from Universidade Federal de Minas Gerais. Software Engineer at @PathPointLabs.',
        location: '',
        company: '',
      } as GithubUser);
    }
  }

  public get_repo(user_name: string, repo_name: string, callback: (user: GithubRepo) => void, callback_error: () => void){
    if(environment.production){
      this.http.get(`${environment.endpoint.github}repos/${user_name}/${repo_name}`).toPromise()
      .then((res) => {
        callback(res as GithubRepo);
      })
      .catch(callback_error);
    }
    else{
      callback({
        name: repo_name,
        full_name: `${user_name}/${repo_name}`,
        owner: {
          login: user_name,
          id: -1,
          avatar_url: 'https://avatars.githubusercontent.com/u/17275772?v=4',
          html_url: `https://github.com/${user_name}`
        },
        html_url: `https://github.com/${user_name}/${repo_name}`,
        description: 'Mock repository',
        stargazers_count: null,
        language: null,
        forks: null,
        forks_count: null,
        open_issues: null,
        open_issues_count: null,
        license: null,
        watchers: null,
        network_count: null,
        subscribers_count: null,
    } as GithubRepo);
    }
  }

}
