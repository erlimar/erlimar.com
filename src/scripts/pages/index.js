// Copyright (c) Erlimar Silva Campos. All rights reserved.
// Licensed under the Private License. More license information in LICENSE.

import '../../styles/pages/index'
import logo from '../../images/logo-horizontal.png'

export function setup() {
    let image = document.querySelector('#main-container img')
    let link = document.querySelector('#main-container a')

    image.src = logo

    link.textContent = '+55 (61) 99224-3020'
    link.href = 'https://api.whatsapp.com/send?1=pt_BR&phone=5561992243020'
    link.target = '_blank'
}