


type EmptyStateProps = {
    message: string;
}

export const EmptyState = (props: EmptyStateProps) => {
    return (
        <div className="border border-gray-200 rounded-lg bg-white p-8 text-center text-gray-500">
            <p>{props.message}</p>
        </div>
    )
}