import React from "react";
import './Header.css';
import logoImg from '../../assets/img/logo-photoo.svg';
import iconeImg from '../../assets/img/icone.svg';
import carrinhoImg from '../../assets/img/carrinho.svg';
import buscaImg from '../../assets/img/busca.svg';
import instaImg from '../../assets/img/instagram.svg';

import faceImg from '../../assets/img/face.svg';


export function Header() {
    return (
        <>
        <div className="navbar">
            <div className="logo-photoo">
                <img src= { logoImg } alt="" />
            </div>
            <ul className="nav-icons">
                <li><img src= {buscaImg } alt="" /></li>
                <li><img src= { iconeImg} alt="" /></li>
                <li><img src= { carrinhoImg} alt="" /></li>
            </ul>
        </div>




        </>
    )
}

