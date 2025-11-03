import Vue from 'vue'
import { currencyUsdFormat } from '../utils/convertCurrency'

Vue.filter('currencyUsdFormat', currencyUsdFormat)