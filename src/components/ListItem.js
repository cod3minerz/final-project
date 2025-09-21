import { Component } from '../core/Component';

export class ListItem extends Component {
  setup(props) {
    const now = new Date();
    const formattedDate = now.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(',', '');
    this.state = {
      id: Date.now(),
      date: formattedDate,
      amount: this.props.amount,
    }
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donate-item';
    this.$rootElement.id = this.state.id;

    this.$rootElement.textContent = `${this.state.date} - `;
    const boldAmount = document.createElement('b');
    boldAmount.textContent = this.state.amount;

    this.deleteButton = document.createElement('button');
    this.deleteButton.textContent = 'Удалить';
    this.deleteButton.dataset.idbtn = this.state.id;
    this.deleteButton.className = 'delete-button';

    this.deleteButton.addEventListener('click', () => {
      this.$rootElement.remove();

      if (props.onDelete) {
        props.onDelete(this.state.amount);
      }
    });

    this.$rootElement.append(boldAmount, this.deleteButton);
  }
}
