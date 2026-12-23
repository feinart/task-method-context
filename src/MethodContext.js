import { EventEmitter } from './EventEmitter';

const clickHandler = () => {
    obj.count += 1;
};

export const obj = {
    count: 0,

    subscribe() {
        EventEmitter.on('click', clickHandler);
    },

    unsubscribe() {
        EventEmitter.off('click', clickHandler);
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },

    second() {
        // здесь ничего писать не нужно
    },
};
