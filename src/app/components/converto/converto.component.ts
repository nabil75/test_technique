import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { ConvertoSaisie } from '../../models/converto-saisie.model';
import { ReactiveFormsModule } from '@angular/forms';
import { BehaviorSubject, Subscription, interval } from 'rxjs';
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';



@Component({
  selector: 'app-converto',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatSlideToggleModule, MatFormFieldModule, MatDividerModule, MatTableModule, ReactiveFormsModule, MatChipsModule,FormsModule],
  templateUrl: './converto.component.html',
  styleUrls: ['./converto.component.css']
})
export class ConvertoComponent {

  displayedColumns: string[] = [
  'tauxReel',
  'tauxSaisi',
  'valeurInitiale',
  'valeurCalculee',
  'timestamp',
];

  history = new MatTableDataSource<ConvertoSaisie>([]);

  constructor() {}

  inputValue !: number;
  modeEuro = '€';
  modeDollar = '$';
  modeDefault = true;
  resultat !: number ;
  tauxFixe !: number;
  isTauxFixe: boolean = false;

  changerMode() {
    this.modeDefault = !this.modeDefault;
    this.modeEuro = this.modeDefault? '€' : '$';
    this.modeDollar = this.modeDefault? '$' : '€';
    this.resultat = this.inputValue * (this.modeDefault ? this.tauxEURUSD : 1 / this.tauxEURUSD);
    
  }

  tauxEURUSD = 1.1;
  maValeur = new BehaviorSubject<number>(0);
  subscription: Subscription | undefined;

  ngOnInit() {
    this.demarrerFluctuation();
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  demarrerFluctuation() {
    // on stoppe tout ancien interval
    this.subscription?.unsubscribe();

    this.subscription = interval(3000).subscribe(() => {
      const variation = (Math.random() * 0.1) - 0.05;
      this.tauxEURUSD = parseFloat((this.tauxEURUSD * (1 + variation)).toFixed(4));

      // si aucun taux fixe, on met à jour le résultat
      const diffTaux = Math.abs(this.tauxFixe - this.tauxEURUSD);
      if (!this.tauxFixe) {
        this.mettreAJourResultat();
      }
          this.addToHistory(
          this.tauxEURUSD || 0,
          this.tauxFixe,
          this.inputValue || 0,
          this.resultat,
          new Date()

        );
    });
  }

  arreterFluctuation() {
    this.subscription?.unsubscribe();
  }

  changerTaux() {
    const diffTaux = Math.abs(this.tauxFixe - this.tauxEURUSD);
    console.log('Différence de taux :', diffTaux);
    if (this.tauxFixe && this.tauxFixe > 0) {
      // Arrêter la fluctuation pendant l'utilisation du taux fixe
      this.arreterFluctuation();
      const montant = Number(this.inputValue) || 0;
      this.resultat = +(montant * this.tauxFixe).toFixed(4);
    } else {
      // Si champ vidé, redémarrer la fluctuation
      this.demarrerFluctuation();
    }
  }
  
  mettreAJourResultat() {
    const montant = Number(this.inputValue) || 0;
    if (this.modeDefault) {
      // EUR -> USD
      this.resultat = +(montant * this.tauxEURUSD).toFixed(4);
    } else {
      // USD -> EUR
      this.resultat = +(montant / this.tauxEURUSD).toFixed(4);
    }

  }


addToHistory(
  tauxReel: number,
  tauxSaisi: number,
  inputValue: number,
  resultat: number,
  timestamp: Date | undefined
) {
  const entry: ConvertoSaisie = {
    tauxReel,
    tauxSaisi,
    input: inputValue,
    resultat,
    timestamp: new Date(),
  };

  // Insertion d'une nouvelle entrée en haut de la liste
  const updatedData = [entry, ...this.history.data];

  // On garde uniquement les 5 dernières entrées
  this.history.data = updatedData.slice(0, 5);
}
}