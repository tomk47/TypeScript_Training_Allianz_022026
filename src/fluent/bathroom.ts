import { EntryHall } from "./entry_hall.ts";

export class Bathroom {
  readonly visitorName: string;

  constructor(visitorName: string) {
    this.visitorName = visitorName;
    console.log(`Návštěvník ${this.visitorName} vstoupil na toaletu.`);
  }

  returnToEntryHall() {
    console.log(
      `Návštěvník ${this.visitorName} odchází z toalety do vstupní haly`,
    );
    return new EntryHall(this.visitorName);
  }

  washHands() {
    console.log(
      `Návštěvník ${this.visitorName} si nad tím myje ruce`,
    );
    return this;
  }
}