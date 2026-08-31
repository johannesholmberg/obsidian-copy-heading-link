import { Editor, MarkdownView, Notice, Plugin, TFile } from "obsidian";

export default class HeadingLinkPlugin extends Plugin {
	async onload() {
		this.addCommand({
			id: "copy-heading-link",
			name: "Copy link to heading under cursor",
			editorCallback: (editor: Editor, view: MarkdownView) => {
				this.copyHeadingLink(editor, view.file);
			},
		});
	}

	private async copyHeadingLink(editor: Editor, file: TFile | null): Promise<void> {
		if (!file) return;

		const headings = this.app.metadataCache.getFileCache(file)?.headings;
		if (!headings || headings.length === 0) {
			new Notice("No headings found in this note");
			return;
		}

		const cursorLine = editor.getCursor().line;
		const heading = headings
			.filter((h) => h.position.start.line <= cursorLine)
			.sort((a, b) => b.position.start.line - a.position.start.line)[0];

		if (!heading) {
			new Notice("No heading above the cursor");
			return;
		}

		const text = heading.heading;
		const link = `[[${file.basename}#${text}|${text}]]`;
		await navigator.clipboard.writeText(link);
		new Notice(`Copied: ${link}`);
	}
}
