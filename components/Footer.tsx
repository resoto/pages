export default function Footer() {
    return (
        <footer className="py-8 bg-white text-zinc-500 text-center border-t border-zinc-200">
            <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </footer>
    );
}
