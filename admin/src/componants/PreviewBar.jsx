import BarDetails from "../../../shared/BarDetails"

export default function ({
    ref,
    form,
    metal,
    images
}) {
    const bar = {
        ...form,
        name: 'Bar Name',
        metal,
        images,
    }
    const breadCrumbs = [
        {
            name: 'Home',
            link: ''
        },
        {
            name: 'Bars',
            link: ''
        },
        {
            name: bar.metal,
            link: ''
        },
        {
            name: bar.code,
            link: ''
        }

    ]
    console.log('previre bar', bar)
    return (
        <>
            <BarDetails
                ref={ref}
                loading={false}
                breadCrumbs={breadCrumbs}
                bar={bar}
                error={null}
                refresh={null}
                preview={true}
            />
        </>
    )
}