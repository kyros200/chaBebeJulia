import { useEffect, useState } from 'react';
import './Header.scss';
import Button from '../shared/Button'
import Modal from '../shared/Modal'

const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(true)

    useEffect(() => {
        if(localStorage.getItem('julia-tutorial') === 'yay') {
            setIsModalOpen(false)
        }
    }, [])

    return (
        <>
            <div className={`header-container`}>
                <div className={`header-content`}>
                    <span>JúliaSoaresNajjar.</span>
                    <Button onClick={() => setIsModalOpen(true)}>?</Button>
                </div>
            </div>
            <Modal open={isModalOpen}>
                <div className='modal-intro-header'>
                    <span>Como esse site funciona?</span>
                    <Button onClick={() => {setIsModalOpen(false); localStorage.setItem('julia-tutorial', "yay")}}>X</Button>
                </div>
                <div className='modal-intro-page'>
                    <span>Esse site foi feito com muito amor para a Júlia!</span>
                    <span>Escolhemos alguns mimos para a Júlia, e esse site foi feito para acompanhar (...)</span>
                    <span style={{fontWeight: '600'}}>Escolhendo algo, se quiser aproveite e mande uma mensagem pra Júlia! Iremos guardar ela com todo amor do mundo e mostraremos ela nos aniversários dela ao longo da vida!</span>
                </div>
            </Modal>
        </>
    )
}

export default Header;