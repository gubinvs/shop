
import { passwordGuidUpdateOuantity } from "./ApiOzonService.js";
import ApiOzonService from "./ApiOzonService.js";



export const updatingProductQuantityFbo = async (setLoading) => {

    setLoading(true);

     try {
        // Правильно склеиваем базовый URL и эндпоинт
        const response = await fetch(`${ApiOzonService}/v1/UpdatingProductQuantity?password=` + passwordGuidUpdateOuantity, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const result = await response.json();

        setLoading(false);
        alert(result);
        
    } catch (error) {
        console.error('Ошибка при отправке запроса в OzonPay:', error);
        throw error;
    }



};