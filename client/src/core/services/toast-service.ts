import { Service } from '@angular/core';
import { containsTree } from '@angular/router';

@Service()
export class ToastService {
    constructor(){
        this.createToastContainer();
    }
   private createToastContainer(){
        if(!document.getElementById('toast-container')){
            const container = document.createElement('div');
            container.id = 'toast-container';
            container.className= 'toast toast-bottom toast-end';
            document.body.appendChild(container);
        }
    }
    createToastElement(message:string, alertClass: string, duration = 5000){
        const toastContainer = document.getElementById('toast-container');
        if(!toastContainer){
            return;
        }
        const toast = document.createElement('div');
        toast.classList.add('alert',alertClass, 'shadow-lg');
        toast.innerHTML = `
        <span>${message}</span>
        <button class="btn btn-sm ml-4 btn-ghost">X</button>
        `
        toast.querySelector('button')?.addEventListener('click',()=>{
            toastContainer.removeChild(toast);
        })
        toastContainer.append(toast);
        setTimeout(()=>{
            if(toastContainer.contains(toast)){
                toastContainer.removeChild(toast);
            }
        }, duration);
    }
        success(message: string, duration?: number){
            this.createToastElement(message,"alert-success");
        }
        error(message: string, duration?: number){
            this.createToastElement(message,"alert-error");
        }
        warning(message: string, duration?: number){
            this.createToastElement(message,"alert-warning");
        }
        info(message: string, duration?: number){
            this.createToastElement(message,"alert-info");
        }
}
