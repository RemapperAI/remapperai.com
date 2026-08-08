export function PageAtmosphereView() {
    return (
        <div aria-hidden='true' className='page-atmosphere pointer-events-none fixed inset-0 -z-10 overflow-hidden'>
            <div className='atmosphere-wash absolute inset-0' />

            <div className='atmosphere-glow atmosphere-glow-a absolute h-[65vh] w-[65vw] rounded-full' />

            <div className='atmosphere-glow atmosphere-glow-b absolute h-[50vh] w-[50vw] rounded-full' />

            <div className='atmosphere-glow atmosphere-glow-c absolute h-[55vh] w-[70vw] rounded-full' />
        </div>
    )
}
