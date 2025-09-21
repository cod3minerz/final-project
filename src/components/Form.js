import { Component } from '../core/Component';

export class Form extends Component {
  setup(props) {
    this.state = {
      amount: '',
    }

    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';
    const $label = document.createElement('label');
    $label.textContent = 'Введите сумму в $';
    $label.className = 'donate-form__input-label';

    this.$input =  document.createElement('input');
    this.$input.className = 'donate-form__donate-input';
    this.$input.name = 'amount';
    this.$input.type = 'number';
    this.$input.max = 100;
    this.$input.min = 1;
    this.$input.required = true;
    $label.append(this.$input);

    this.$button = document.createElement('button');
    this.$button.textContent = 'Задонатить';
    this.$button.className = 'donate-form__submit-button';
    this.$button.type = 'submit';
    this.$rootElement.append($label, this.$button);

    this.$input.addEventListener('input', this.handleInput.bind(this));
    this.$rootElement.addEventListener('submit', this.handleSubmit.bind(this));
  }

  get isValid() {
    const amount = Number(this.state.amount);
    return !isNaN(amount) && this.state.amount >= 1 && this.state.amount <= 100;
  }

  handleInput(event) {
    this.state.amount = event.target.value;
    if (!this.isValid) {
      this.$button.disabled = true;
    } else {
      this.$button.disabled = false;
    }
  }


  handleSubmit(event) {
    event.preventDefault();
    if (this.isValid) {
      console.log(this.state.amount, 'form js');
      this.props.onSubmit(Number(this.state.amount));
      this.state.amount = '';
      this.$input.value = '';
    }
  }
}
