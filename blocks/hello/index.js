( function ( blocks, blockEditor, element ) {
	var el = element.createElement;
	var RichText = blockEditor.RichText;
	var useBlockProps = blockEditor.useBlockProps;
	var AlignmentToolbar = blockEditor.AlignmentToolbar;
	var BlockControls = blockEditor.BlockControls;

	blocks.registerBlockType( 'wpb/hello', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var blockProps = useBlockProps( {
				style: { textAlign: attributes.align },
			} );

			return el(
				element.Fragment,
				{},
				el(
					BlockControls,
					{ group: 'block' },
					el( AlignmentToolbar, {
						value: attributes.align,
						onChange: function ( next ) {
							props.setAttributes( { align: next || 'left' } );
						},
					} )
				),
				el(
					'div',
					blockProps,
					el( RichText, {
						tagName: 'p',
						className: 'wpb-hello__message',
						value: attributes.message,
						allowedFormats: [ 'core/bold', 'core/italic' ],
						onChange: function ( next ) {
							props.setAttributes( { message: next } );
						},
						placeholder: 'Write a greeting…',
					} )
				)
			);
		},

		save: function ( props ) {
			var attributes = props.attributes;
			var blockProps = useBlockProps.save( {
				style: { textAlign: attributes.align },
			} );

			return el(
				'div',
				blockProps,
				el( RichText.Content, {
					tagName: 'p',
					className: 'wpb-hello__message',
					value: attributes.message,
				} )
			);
		},
	} );
} )( window.wp.blocks, window.wp.blockEditor, window.wp.element );
