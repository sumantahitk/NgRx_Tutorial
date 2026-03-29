import { Component, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset } from './store/counter.actions';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { counterFeature } from './store/counter.feature';
import { formFeature } from './form/form.feature';
import { resetForm, updateFormField } from './form/form.action';


@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
  counter$! :Observable<number>;

  form$ : Observable<{name:string; email:string}>;

  constructor(private store:Store){
    this.counter$=this.store.select(counterFeature.selectCounterState);
    this.form$=this.store.select(formFeature.selectFormState);
  }

    inc(){
      this.store.dispatch(increment());
    }

    dec(){
      this.store.dispatch(decrement());
    }

    reset(){
      this.store.dispatch(reset());
    }


    updateField(field:'name' | 'email',value:string){
      this.store.dispatch(updateFormField({field,value}));
    }

    resetForm(){
      this.store.dispatch(resetForm());
    }


}
