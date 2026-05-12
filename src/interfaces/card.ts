export interface Condition {
  text?: string
  text3?: string
}

export interface Data {
  plan: string
  megas: string
  conditions: Array<Condition>
  subtext: string
  subtext2: string
  subtext3: string
  subtext4: string
  subtext5: string
  subtext6: string
  subtext7: string
  icon1: string
  icon2: string
  icon3: string
  iconpromo1: string
  iconpromo2: string
  iconpromo3: string
  price?: string
  promotion?: string
  unlimited?: string
  phoneImg?: string
  promo?: string
  subpromo?: string
  title?: string
  title2?: string
  title3?: string
  featured?: boolean
  featured2?: boolean
  productId?: number
  subProductId?: number
}

export interface Plan {
  msg?: string
  data: Array<Data>
}

export interface Card {
  [key: string]: Plan
}