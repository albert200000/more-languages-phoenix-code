/*

Plugin:         More Languages for Phoenix Code

File:           main.js

Description:    A plugin to extend code and markup language support in Phoenix
                Code using the native CodeMirror language modes.

                This plugin currently supports syntax highlighting and comment
                hotkeys for Batch, Brainfuck, COBOL, Common Lisp, Cython, D,
                Django, Fortran, HTTP, IDL, Julia, LaTeX, LiveScript,
                Mathematica, Pascal, PowerShell, R,
                reStructuredText (RST/reST), Solidity, sTeX, and Swift.
*/

define(function (require, exports, module) {

    "use strict";

    var LanguageManager = brackets.getModule("language/LanguageManager");

    // Batch highlighting support.
    //
    //  - Third-party dependency sourced from {CodeStore} Public.
    //     * https://www.codestore.cloud/public-snippets/6799646300799306030
    //     * https://stackoverflow.com/questions/53505246
    //
    //  - Primary copyright: Franz Deschler
    //
    //  - License: None
    //
    //  - Contributors:
    //     * Franz Deschler
    //
    //  - Minor edits made by Erick Shepherd for local plugin implementation.
    //

    require('./extra_modes/codemirror-batch/batch');
    require('./extra_modes/codemirror-twig/main');

    LanguageManager.getLanguage("html").removeFileExtension(["twig"]);
    LanguageManager.getLanguage("twigmixed").addFileExtension("twig");

    LanguageManager.defineLanguage("batch", {
        name:           "Batch",
        mode:           ["batch", "text/x-batch"],
        fileExtensions: ["bat", "cmd"]
    });

    // Brainfuck highlighting support.
    LanguageManager.defineLanguage("brainfuck", {
        name:           "Brainfuck",
        mode:           "brainfuck",
        fileExtensions: ["bf"],
    });

    // COBOL highlighting support.
    LanguageManager.defineLanguage("cobol", {
        name:           "COBOL",
        mode:           "cobol",
        fileExtensions: ["cbl", "cob", "cpy"],
        lineComment:    ["*"]
    });

    // Common Lisp highlighting support.
    LanguageManager.defineLanguage("commonlisp", {
        name:           "Common Lisp",
        mode:           "commonlisp",
        fileExtensions: ["cl", "lisp"],
        lineComment:    [";;"]
    });

    // Cython highlighting support.
    LanguageManager.defineLanguage("cython", {
        name:           "Cython",
        mode:           ["python", "text/x-cython"],
        fileExtensions: ["pyx"],
        lineComment:    ["#"],
        blockComment:   ["\"\"\"", "\"\"\""]
    });

    // D highlighting support.
    LanguageManager.defineLanguage("d", {
        name:           "D",
        mode:           "d",
        fileExtensions: ["d"],
        lineComment:    ["//"],
        blockComment:   ["/*", "*/"]
    });

    // Django highlighting support.
    LanguageManager.defineLanguage("django", {
        name:           "Django",
        mode:           "django",
        fileExtensions: ["dj.html", "djt", "djt.html", "html.dj", "html.djt"]
    });

    // Fortran highlighting support.
	LanguageManager.defineLanguage("fortran", {
        name:           "Fortran",
        mode:           "fortran",
        fileExtensions: ["F",   "F03", "F08", "F90",
                         "F95", "FOR", "FPP", "FTN",
                         "f",   "f03", "f08", "f90",
                         "f95", "for", "fpp", "ftn"],
        lineComment:    ["!"],
    });

    // HTTP highlighting support.
	LanguageManager.defineLanguage("http", {
        name:           "HTTP",
        mode:           "http",
        fileExtensions: ["http", "https"]
    });

    // IDL highlighting support.
	LanguageManager.defineLanguage("idl", {
        name:           "IDL",
        mode:           "idl",
        fileExtensions: ["idl"],
        lineComment:    [";;"]
    });

    // Julia highlighting support.
	LanguageManager.defineLanguage("julia", {
        name:           "Julia",
        mode:           "julia",
        fileExtensions: ["jl"],
        lineComment:    ["#"],
        blockComment:   ["#=", "=#"]
    });

    // LiveScript highlighting support.
	LanguageManager.defineLanguage("livescript", {
        name:           "LiveScript",
        mode:           "livescript",
        fileExtensions: ["ls"],
        lineComment:    ["#"],
        blockComment:   ["/*", "*/"]
    });

    // Mathematica highlighting support.
	LanguageManager.defineLanguage("mathematica", {
        name:           "Mathematica",
        mode:           "mathematica",
        fileExtensions: ["m", "mt", "nb"],
        blockComment:   ["(*", "*)"]
    });

    // Pascal highlighting support.
	LanguageManager.defineLanguage("pascal", {
        name:           "Pascal",
        mode:           "pascal",
        fileExtensions: ["pas", "pp"],
        lineComment:    ["//"],
        blockComment:   ["(*", "*)"]
    });

    // PowerShell highlighting support.
	LanguageManager.defineLanguage("powershell", {
        name:           "PowerShell",
        mode:           "powershell",
        fileExtensions: ["ps1"],
        lineComment:    ["#"],
        blockComment:   ["<#", "#>"]
    });

    // R highlighting support.
	LanguageManager.defineLanguage("r", {
        name:           "R",
        mode:           "r",
        fileExtensions: ["R", "RData", "r", "rda", "rds", "Rproj"],
        lineComment:    ["#"]
    });

    // reStructuredText (RST / reST) highlighting support.
	LanguageManager.defineLanguage("restructuredtext", {
        name:           "reStructuredText",
        mode:           "rst",
        fileExtensions: ["rst", "rest", "reST", "REST"]
    });

    // sTeX / LaTeX highlighting support.
	LanguageManager.defineLanguage("stex", {
        name:           "sTeX",
        mode:           "stex",
        fileExtensions: ["tex", "stex"]
    });

    // Swift highlighting support.
	LanguageManager.defineLanguage("swift", {
        name:           "Swift",
        mode:           "swift",
        fileExtensions: ["swift"],
        lineComment:    ["//"],
        blockComment:   ["/*", "*/"]
    });

    // Dockerfile highlighting support.
	LanguageManager.defineLanguage("dockerfile", {
        name:           "Dockerfile",
        mode:           "dockerfile",
        fileExtensions: ["dockerfile", "Dockerfile"],
        fileNames:      ["dockerfile", "Dockerfile"],
        lineComment:    ["#"]
    });
});
