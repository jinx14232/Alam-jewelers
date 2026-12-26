import Tabs from './Tabs.jsx'
import ProductCatelog from './ProductCatelog.jsx'
import { useSearchParams } from 'react-router-dom'
import { storeGenderText } from '../../../shared/untilities.js';
function ProductShop() {

    const [searchParams, setSearchParams] = useSearchParams();

    //tabs
    const TABS = ['Women', 'Men', 'New Born']
    const currentTab = searchParams.get('tab') || storeGenderText[TABS[0]]


    return (
        <section className='shop'>

            <Tabs
                tabs={TABS}
                currentTab={currentTab}
                handleClick={(e) => {
                    if (currentTab == storeGenderText[e.currentTarget.innerText])
                        return
                    setSearchParams(prev => {
                        const params = new URLSearchParams(prev)
                        params.set('tab', storeGenderText[e.currentTarget.innerText])
                        return params
                    })
                }
                }
            />

            <ProductCatelog
                currentTab={currentTab}
            />

        </section>
    )
}

export default ProductShop