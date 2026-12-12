import ProductDetails from "../../../../shared/ProductDetails"

export default function ({
    ref,
    basicInfo,
    category,
    metals,
    stoneInfo,
    images,
    video_url = ''
}) {
    const product = {
        ...basicInfo,
        category,
        images,
        video_url,
        metals,
        stoneInfo
    }
    const breadCrumbs = [
        {
            name: 'Home',
            link: ''
        },
        {
            name: product.gender,
            link: ''
        },
        {
            name: product.category,
            link: ''
        },
        {
            name: product.code,
            link: ''
        }

    ]
    console.log(product)
    return (
        <>
            <ProductDetails
                ref={ref}
                loading={false}
                breadCrumbs={breadCrumbs}
                product={product}
                error={null}
                refresh={null}
                preview={true}
            />
        </>
    )
}