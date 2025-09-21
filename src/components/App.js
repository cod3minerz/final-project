import { Component } from '../core/Component';
import { Form } from './Form';
import { List } from './List';
import { ListItem } from './ListItem';

export class App extends Component {
  setup(props) {
    this.state = {
      total: 0,
      donates: [],
    }

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';
    const $title = document.createElement('h1');
    $title.className = 'total-amount';
    $title.textContent = 'Итого: $'
    const $spanCounter = document.createElement('span');
    $spanCounter.textContent = this.state.total;
    $title.append($spanCounter);
    this.$rootElement.appendChild($title);
    this.$total = $spanCounter;
    
    const donateForm = new Form({
      onSubmit: this.onItemCreate.bind(this),
    });
    this.$rootElement.appendChild(donateForm.$rootElement);
    const donateList = new List();
    this.$rootElement.appendChild(donateList.$rootElement);

    this.donateList = donateList;
  }
  
  onItemCreate(amount) {
    console.log(amount, 'app js');
    const item = new ListItem({
      amount: amount,
      onDelete: (deletedAmount) => {
        this.state.total -= deletedAmount;
        this.$total.textContent = this.state.total;
      }
    });
    this.state.donates.push(item);
    console.log(this.state.donates);
    this.donateList.addItem(item);
    this.state.total += amount;
    this.$total.textContent = this.state.total;
  }
}
